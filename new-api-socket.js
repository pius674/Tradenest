/**
 * Compatibility layer between the bot engine (written for Deriv's legacy API)
 * and Deriv's new API (api.derivws.com, OTP-authenticated WebSocket).
 *
 * The bot engine keeps sending legacy messages. This socket:
 *  - answers `authorize` locally (the OTP URL is already authenticated),
 *  - renames/removes request fields the new API changed,
 *  - maps responses back to the legacy field names the engine and UI read.
 *
 * Field changes follow https://developers.deriv.com/comparison/
 */
import { getDerivSession } from '@/utils/deriv-oauth';

// Fields the new API no longer accepts in requests.
const REMOVED_REQUEST_KEYS = [
    'loginid',
    'landing_company',
    'landing_company_short',
    'product_type',
    'barrier_range',
    'date_start',
    'trade_risk_profile',
    'trading_period_start',
    'app_markup_percentage',
];

// Response fields the new API sends as strings but the engine expects as numbers.
const NUMERIC_RESPONSE_KEYS = new Set([
    'ask_price',
    'payout',
    'spot',
    'bid_price',
    'buy_price',
    'sell_price',
    'current_spot',
    'entry_spot',
    'entry_tick',
    'exit_tick',
    'sell_spot',
    'profit',
    'profit_percentage',
    'commission',
    'balance_after',
    'balance',
]);

const MARKET_NAMES = {
    synthetic_index: 'Derived',
    forex: 'Forex',
    indices: 'Stock Indices',
    commodities: 'Commodities',
    cryptocurrency: 'Cryptocurrencies',
    basket_index: 'Basket Indices',
};

const SUBMARKET_NAMES = {
    random_index: 'Continuous Indices',
    random_daily: 'Daily Reset Indices',
    crash_index: 'Crash/Boom Indices',
    jump_index: 'Jump Indices',
    step_index: 'Step Indices',
    major_pairs: 'Major Pairs',
    minor_pairs: 'Minor Pairs',
    smart_fx: 'Smart FX',
    metals: 'Metals',
    energy: 'Energy',
    americas_OTC: 'American indices',
    asia_oceania_OTC: 'Asian indices',
    europe_OTC: 'European indices',
    non_stable_coin: 'Cryptocurrencies',
};

// ---- Optional on-screen traffic log: open the site with ?debug=1 -------------------------------
const MAX_LOG_LINES = 60;
const debug_lines = [];
let debug_el = null;

// TEMPORARY: set to false once the market problem is solved, so visitors do not see the log.
const ALWAYS_DEBUG = true;

const isDebugOn = () => {
    if (ALWAYS_DEBUG) return true;
    try {
        return new URLSearchParams(window.location.search).has('debug');
    } catch {
        return false;
    }
};

export const debugLog = (direction, text) => {
    if (!isDebugOn()) return;
    try {
        if (/"msg_type":"(tick|ohlc|candles)"/.test(text) || /^\{"ticks":/.test(text)) return;
        debug_lines.push(`${direction} ${String(text).slice(0, 260)}`);
        if (debug_lines.length > MAX_LOG_LINES) debug_lines.shift();
        if (!document.body) {
            document.addEventListener('DOMContentLoaded', () => debugLog('**', 'page ready'), { once: true });
            return;
        }
        if (!debug_el) {
            debug_el = document.createElement('pre');
            debug_el.style.cssText =
                'position:fixed;left:0;right:0;bottom:0;max-height:38vh;overflow:auto;margin:0;padding:6px;' +
                'font:10px/1.3 monospace;background:rgba(0,0,0,.88);color:#7CFC7C;z-index:99999;white-space:pre-wrap;word-break:break-all;';
            debug_el.addEventListener('click', () => {
                debug_el.style.maxHeight = debug_el.style.maxHeight === '2.2em' ? '38vh' : '2.2em';
            });
            document.body.appendChild(debug_el);
        }
        debug_el.textContent = debug_lines.join('\n');
        debug_el.scrollTop = debug_el.scrollHeight;
    } catch {
        // debug output must never break trading
    }
};

// Pop-up report of Deriv error replies (works even if the green panel cannot be shown).
const reported_errors = new Set();
const reportDerivError = parsed => {
    try {
        const code = parsed?.error?.code ?? 'unknown';
        const key = `${parsed?.msg_type}:${code}`;
        debugLog('ERR', `${key} ${parsed?.error?.message ?? ''}`);
        if (!isDebugOn() || reported_errors.has(key) || reported_errors.size >= 4) return;
        reported_errors.add(key);
        setTimeout(
            () => window.alert(`Deriv replied with an error\nrequest: ${parsed?.msg_type}\ncode: ${code}\n${parsed?.error?.message ?? ''}`),
            0
        );
    } catch {
        // reporting must never break trading
    }
};

// Error codes that make the app log the user out. On the authenticated trading socket these only
// appear for requests the new API does not offer, so they must not be treated as "logged out".
const LOGOUT_ERROR_CODES = ['AuthorizationRequired', 'InvalidToken', 'DisabledClient'];

// Also show page errors in the log (installed once).
let debug_hooks_installed = false;
const installDebugHooks = () => {
    if (debug_hooks_installed || typeof window === 'undefined' || !isDebugOn()) return;
    debug_hooks_installed = true;
    debugLog('**', 'debug log on (tap the green panel to shrink or enlarge it)');
    window.addEventListener('error', e => debugLog('ERR', `${e.message} @ ${String(e.filename).split('/').pop()}:${e.lineno}`));
    window.addEventListener('unhandledrejection', e => {
        const reason = e.reason;
        debugLog('REJ', reason?.message ?? JSON.stringify(reason)?.slice(0, 200) ?? String(reason));
    });
    const original_console_error = console.error;
    const describe = a => {
        try {
            if (a instanceof Error) return a.message;
            if (typeof a === 'string') return a;
            return JSON.stringify(a);
        } catch {
            return String(a);
        }
    };
    console.error = (...args) => {
        try {
            debugLog('CERR', args.map(describe).join(' '));
        } catch {
            // never let logging break the app
        }
        original_console_error.apply(console, args);
    };
};

const prettify = value =>
    String(value)
        .replace(/_/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase());

const isPlainObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);

const renameSymbolKeys = value => {
    if (Array.isArray(value)) return value.map(renameSymbolKeys);
    if (!isPlainObject(value)) return value;
    const result = {};
    Object.keys(value).forEach(key => {
        if (REMOVED_REQUEST_KEYS.includes(key)) return;
        const new_key = key === 'symbol' ? 'underlying_symbol' : key;
        result[new_key] = renameSymbolKeys(value[key]);
    });
    return result;
};

/** Legacy request -> new API request. Returns null when the request is answered locally. */
export const toNewRequest = request => {
    if (!isPlainObject(request)) return request;
    let req = renameSymbolKeys(request);

    // Multi-account balance was removed in the new API.
    if ('balance' in req && 'account' in req) {
        const { account, ...rest } = req;
        req = rest;
    }

    // Currency is no longer a contracts_for parameter.
    if ('contracts_for' in req && 'currency' in req) {
        const { currency, ...rest } = req;
        req = rest;
    }

    // Higher/Lower is its own contract type in the new API (a CALL/PUT with a barrier).
    const fixContractType = target => {
        if (!isPlainObject(target)) return;
        const has_barrier = target.barrier !== undefined && target.barrier !== null && target.barrier !== '';
        if (has_barrier && target.contract_type === 'CALL') target.contract_type = 'HIGHER';
        if (has_barrier && target.contract_type === 'PUT') target.contract_type = 'LOWER';
    };
    if ('proposal' in req) fixContractType(req);
    if (isPlainObject(req.parameters)) fixContractType(req.parameters);

    return req;
};

const pushLegacyAliases = obj => {
    if (obj.underlying_symbol !== undefined && obj.symbol === undefined) obj.symbol = obj.underlying_symbol;
    if (obj.underlying_symbol_name !== undefined && obj.display_name === undefined) {
        obj.display_name = obj.underlying_symbol_name;
    }
    if (obj.underlying_symbol_type !== undefined && obj.symbol_type === undefined) {
        obj.symbol_type = obj.underlying_symbol_type;
    }
    if (obj.pip_size !== undefined && obj.pip === undefined && obj.underlying_symbol !== undefined) {
        obj.pip = obj.pip_size;
    }
    if (obj.underlying_symbol !== undefined && typeof obj.market === 'string') {
        if (obj.market_display_name === undefined) obj.market_display_name = MARKET_NAMES[obj.market] ?? prettify(obj.market);
        if (typeof obj.submarket === 'string' && obj.submarket_display_name === undefined) {
            obj.submarket_display_name = SUBMARKET_NAMES[obj.submarket] ?? prettify(obj.submarket);
        }
        if (typeof obj.subgroup === 'string' && obj.subgroup_display_name === undefined) {
            obj.subgroup_display_name = prettify(obj.subgroup);
        }
    }
};

const walkResponse = value => {
    if (Array.isArray(value)) return value.forEach(walkResponse);
    if (!isPlainObject(value)) return;
    Object.keys(value).forEach(key => {
        const child = value[key];
        if (typeof child === 'string' && NUMERIC_RESPONSE_KEYS.has(key) && child.trim() !== '' && !isNaN(Number(child))) {
            value[key] = Number(child);
        } else {
            walkResponse(child);
        }
    });
    pushLegacyAliases(value);
};

/** New API response -> legacy-shaped response (mutates and returns it). */
export const toLegacyResponse = (response, session) => {
    if (!isPlainObject(response)) return response;
    walkResponse(response);

    if (isPlainObject(response.proposal) && response.proposal.display_value === undefined) {
        const { ask_price } = response.proposal;
        if (ask_price !== undefined) response.proposal.display_value = String(ask_price);
    }

    // Engine/UI read balance.accounts[loginid]; the new API only reports the active account.
    if (isPlainObject(response.balance) && !response.balance.accounts) {
        const { loginid, balance, currency } = response.balance;
        const id = loginid ?? session?.active_account_id;
        const account = session?.accounts?.find(a => a.account_id === id);
        if (id) {
            response.balance.accounts = {
                [id]: {
                    balance,
                    currency,
                    converted_amount: balance,
                    demo_account: account?.account_type === 'demo' ? 1 : 0,
                    status: 1,
                    type: account?.account_type === 'demo' ? 'virtual' : 'deriv',
                },
            };
            response.balance.total = response.balance.total ?? {};
        }
    }

    return response;
};

/** The `authorize` answer, built from the OAuth session (the OTP URL already authenticated us). */
export const buildAuthorizeResponse = (request, session) => {
    const active = session.accounts.find(a => a.account_id === session.active_account_id) ?? session.accounts[0];
    const toLegacyAccount = account => ({
        loginid: account.account_id,
        currency: account.currency,
        is_virtual: account.account_type === 'demo' ? 1 : 0,
        is_disabled: account.status === 'inactive' ? 1 : 0,
        account_type: 'trading',
        account_category: 'trading',
        landing_company_name: account.account_type === 'demo' ? 'virtual' : 'svg',
        created_at: 0,
        linked_to: [],
    });
    const is_virtual = active?.account_type === 'demo' ? 1 : 0;
    return {
        msg_type: 'authorize',
        echo_req: request,
        ...(request.req_id !== undefined ? { req_id: request.req_id } : {}),
        authorize: {
            loginid: active?.account_id,
            balance: Number(active?.balance ?? 0),
            currency: active?.currency ?? 'USD',
            is_virtual,
            email: '',
            fullname: '',
            country: '',
            user_id: 0,
            preferred_language: 'EN',
            landing_company_name: is_virtual ? 'virtual' : 'svg',
            landing_company_fullname: 'Deriv',
            scopes: ['read', 'trade', 'trading_information'],
            local_currencies: {},
            linked_to: [],
            upgradeable_landing_companies: [],
            account_list: session.accounts.map(toLegacyAccount),
        },
    };
};

/**
 * Account-management requests the new trading socket does not offer. The app only reads
 * them for display/limits, and an error reply is treated by the app as "logged out", so
 * answer them locally with neutral, successful data.
 */
export const buildLocalResponse = request => {
    if (!isPlainObject(request)) return null;
    const base = {
        echo_req: request,
        ...(request.req_id !== undefined ? { req_id: request.req_id } : {}),
    };
    if ('get_self_exclusion' in request) {
        return { ...base, msg_type: 'get_self_exclusion', get_self_exclusion: {} };
    }
    if ('get_settings' in request) {
        return {
            ...base,
            msg_type: 'get_settings',
            get_settings: {
                email: '',
                residence: '',
                country_code: '',
                first_name: '',
                last_name: '',
                preferred_language: 'EN',
            },
        };
    }
    if ('get_account_status' in request) {
        return {
            ...base,
            msg_type: 'get_account_status',
            get_account_status: {
                status: [],
                currency_config: {},
                risk_classification: 'low',
                prompt_client_to_authenticate: 0,
                authentication: {},
            },
        };
    }
    return null;
};

/**
 * WebSocket that speaks legacy to the bot engine and the new API to Deriv.
 * `session` is the OAuth session for an authenticated (OTP) socket, or null for the public socket.
 */
export class NewApiSocket extends WebSocket {
    constructor(url, session = null) {
        super(url);
        installDebugHooks();
        this._session = session;
        this._wrapped = new Map();
        this._onmessage = null;
        debugLog('**', `socket opening: ${String(url).split('?')[0]} (${session ? 'authenticated' : 'public'})`);
        super.addEventListener('close', e => debugLog('**', `socket closed code=${e.code} reason=${e.reason}`));
        super.addEventListener('error', () => debugLog('**', 'socket error'));
    }

    addEventListener(type, listener, options) {
        if (type === 'message' && typeof listener === 'function') {
            const wrapped = event => {
                if (event.__legacy) return listener.call(this, event);
                let data = event.data;
                debugLog('<-', data);
                try {
                    const parsed = toLegacyResponse(JSON.parse(data), this._session);
                    if (parsed?.error) {
                        reportDerivError(parsed);
                        if (this._session && LOGOUT_ERROR_CODES.includes(parsed.error.code)) {
                            parsed.error = { ...parsed.error, code: `NewApi_${parsed.error.code}` };
                        }
                    }
                    data = JSON.stringify(parsed);
                } catch {
                    // not JSON: pass through untouched
                }
                const legacy_event = new MessageEvent('message', { data });
                legacy_event.__legacy = true;
                return listener.call(this, legacy_event);
            };
            this._wrapped.set(listener, wrapped);
            return super.addEventListener(type, wrapped, options);
        }
        return super.addEventListener(type, listener, options);
    }

    removeEventListener(type, listener, options) {
        if (type === 'message' && this._wrapped.has(listener)) {
            const wrapped = this._wrapped.get(listener);
            this._wrapped.delete(listener);
            return super.removeEventListener(type, wrapped, options);
        }
        return super.removeEventListener(type, listener, options);
    }

    get onmessage() {
        return this._onmessage;
    }

    set onmessage(handler) {
        if (this._onmessage) this.removeEventListener('message', this._onmessage);
        this._onmessage = handler;
        if (handler) this.addEventListener('message', handler);
    }

    send(data) {
        debugLog('->', data);
        let request;
        try {
            request = JSON.parse(data);
        } catch {
            return super.send(data);
        }

        const local_response =
            isPlainObject(request) && 'authorize' in request && this._session
                ? buildAuthorizeResponse(request, this._session)
                : buildLocalResponse(request);

        if (local_response) {
            debugLog('**', `answered locally: ${local_response.msg_type}`);
            setTimeout(() => {
                const event = new MessageEvent('message', { data: JSON.stringify(local_response) });
                super.dispatchEvent(Object.assign(event, { __legacy: true }));
            }, 0);
            return undefined;
        }

        return super.send(JSON.stringify(toNewRequest(request)));
    }
}

export const getSessionForSocket = () => getDerivSession();

// Show the log from page start, not only once a socket exists.
installDebugHooks();

// Proof that this build is the one running (once per browser session).
try {
    if (isDebugOn() && typeof window !== 'undefined' && !sessionStorage.getItem('deriv_debug_build_shown')) {
        sessionStorage.setItem('deriv_debug_build_shown', '1');
        setTimeout(() => window.alert('Debug build 5 is running'), 2500);
    }
} catch {
    // ignore
}
