/**
 * Deriv's current API renamed several fields (symbol -> underlying_symbol, display_name -> underlying_symbol_name,
 * pip -> pip_size, ...) and removed the translated display names. The charts and the Bot Builder were written
 * for the old names, so this socket quietly adds the old names to every incoming message, and removes the
 * request options the new API no longer accepts. Nothing is removed from the messages, only added.
 */

import { DERIV_PUBLIC_WS_URL } from '@/utils/deriv-oauth';

const NAMES = {
    // markets
    forex: 'Forex',
    synthetic_index: 'Derived',
    derived: 'Derived',
    indices: 'Stock Indices',
    stocks: 'Stocks',
    commodities: 'Commodities',
    cryptocurrency: 'Cryptocurrencies',
    basket_index: 'Basket Indices',
    // sub-groups and sub-markets
    synthetics: 'Synthetics',
    baskets: 'Baskets',
    none: 'None',
    random_index: 'Continuous Indices',
    random_daily: 'Daily Reset Indices',
    crash_index: 'Crash/Boom',
    jump_index: 'Jump Indices',
    step_index: 'Step Indices',
    forex_basket: 'Forex Basket',
    commodity_basket: 'Commodities Basket',
    major_pairs: 'Major Pairs',
    minor_pairs: 'Minor Pairs',
    smart_fx: 'Smart FX',
    metals: 'Metals',
    energy: 'Energy',
};

const prettify = key => NAMES[key] ?? String(key).replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

export const addLegacyFields = node => {
    if (Array.isArray(node)) {
        // Long arrays of numbers (tick history) have nothing to add, so they are skipped quickly.
        if (node.length && typeof node[0] === 'object' && node[0] !== null) node.forEach(addLegacyFields);
        return node;
    }
    if (!node || typeof node !== 'object') return node;

    if (node.underlying_symbol !== undefined) {
        if (node.symbol === undefined) node.symbol = node.underlying_symbol;
        if (node.underlying === undefined) node.underlying = node.underlying_symbol;
        if (node.underlying_symbol_name !== undefined && node.display_name === undefined) {
            node.display_name = node.underlying_symbol_name;
        }
        if (node.underlying_symbol_type !== undefined && node.symbol_type === undefined) {
            node.symbol_type = node.underlying_symbol_type;
        }
        if (node.pip_size !== undefined && node.pip === undefined) node.pip = node.pip_size;
        if (node.market !== undefined && node.market_display_name === undefined) {
            node.market_display_name = prettify(node.market);
        }
        if (node.submarket !== undefined && node.submarket_display_name === undefined) {
            node.submarket_display_name = prettify(node.submarket);
        }
        if (node.subgroup !== undefined && node.subgroup_display_name === undefined) {
            node.subgroup_display_name = prettify(node.subgroup);
        }
    }
    Object.values(node).forEach(addLegacyFields);
    return node;
};

/**
 * The charts read trading_times as markets -> submarkets -> symbols. If the new API names or omits any of
 * these levels, the chart crashes while starting, so every level is guaranteed to exist (empty at worst).
 */
export const normalizeTradingTimes = data => {
    if (data.msg_type !== 'trading_times' || data.error) return data;
    if (!data.trading_times || typeof data.trading_times !== 'object') data.trading_times = {};
    const times = data.trading_times;
    if (!Array.isArray(times.markets)) times.markets = [];
    times.markets.forEach(market => {
        if (!Array.isArray(market.submarkets)) market.submarkets = [];
        market.submarkets.forEach(submarket => {
            if (!Array.isArray(submarket.symbols)) {
                const alternative = submarket.underlying_symbols ?? submarket.underlyings ?? submarket.instruments;
                submarket.symbols = Array.isArray(alternative) ? alternative : [];
            }
            submarket.symbols.forEach(item => {
                if (item.symbol === undefined && item.underlying_symbol !== undefined) item.symbol = item.underlying_symbol;
                if (item.name === undefined && item.underlying_symbol_name !== undefined) {
                    item.name = item.underlying_symbol_name;
                }
                if (!Array.isArray(item.events)) item.events = [];
                if (!item.times || typeof item.times !== 'object') {
                    item.times = { open: ['00:00:00'], close: ['23:59:59'] };
                }
            });
        });
    });
    return data;
};

const BARRIER_CATEGORY_BY_CONTRACT_CATEGORY = {
    callputequal: 'euro_atm',
    endsinout: 'euro_non_atm',
    higherlower: 'euro_non_atm',
    callputspread: 'euro_non_atm',
    staysinout: 'american',
    touchnotouch: 'american',
    highlowticks: 'american',
    runs: 'american',
    multiplier: 'american',
    digits: 'non_financial',
    overunder: 'non_financial',
    evenodd: 'non_financial',
    matchesdiffers: 'non_financial',
    asian: 'asian',
    asians: 'asian',
    reset: 'reset',
    lookback: 'lookback',
    accumulator: 'accumulator',
};

/**
 * The Bot Builder sorts contracts into trade types using `barrier_category`. If the new API leaves it out,
 * it is worked out from the contract category so the trade types still appear.
 */
export const normalizeContractsFor = data => {
    const available = data.msg_type === 'contracts_for' && data.contracts_for?.available;
    if (!Array.isArray(available)) return data;
    available.forEach(item => {
        if (!item || item.barrier_category !== undefined) return;
        if (item.contract_category === 'callput') {
            const has_barrier = item.barrier !== undefined || item.high_barrier !== undefined;
            item.barrier_category = has_barrier ? 'euro_non_atm' : 'euro_atm';
        } else if (BARRIER_CATEGORY_BY_CONTRACT_CATEGORY[item.contract_category]) {
            item.barrier_category = BARRIER_CATEGORY_BY_CONTRACT_CATEGORY[item.contract_category];
        }
    });
    return data;
};

export const fixIncoming = raw => {
    if (typeof raw !== 'string') return raw;
    try {
        const data = JSON.parse(raw);
        if (data && data.error) {
            // Shown in the browser console so that a failing request can be traced.
            // eslint-disable-next-line no-console
            console.warn('[Deriv API error]', data.msg_type, data.error);
        }
        return JSON.stringify(normalizeContractsFor(normalizeTradingTimes(addLegacyFields(data))));
    } catch {
        return raw;
    }
};

export const fixOutgoing = raw => {
    if (typeof raw !== 'string') return raw;
    try {
        const request = JSON.parse(raw);
        if (request.active_symbols !== undefined) {
            // Filters that the new API no longer accepts.
            delete request.product_type;
            delete request.landing_company;
            delete request.landing_company_short;
            delete request.contract_type;
        }
        if (request.proposal !== undefined) {
            if (request.symbol !== undefined && request.underlying_symbol === undefined) {
                request.underlying_symbol = request.symbol;
            }
            delete request.symbol;
            delete request.app_markup_percentage;
        }
        return JSON.stringify(request);
    } catch {
        return raw;
    }
};

const patched = (event, self) => new MessageEvent('message', { data: fixIncoming(event.data), origin: self.url });

// Market information is the same for everyone and is always available on Deriv's public connection, so on the
// logged-in connection these one-off requests are answered by the public connection instead.
const MARKET_DATA_REQUESTS = ['active_symbols', 'trading_times', 'contracts_for', 'time'];

export class CompatWebSocket extends WebSocket {
    #listeners = new Map();
    #relay_market_data = false;
    #public_socket = null;

    constructor(url, options = {}) {
        super(url);
        this.#relay_market_data = Boolean(options.relayMarketData);
        if (this.#relay_market_data) {
            super.addEventListener('close', () => this.#public_socket?.close());
        }
    }

    #sendViaPublicSocket(raw) {
        if (!this.#public_socket || this.#public_socket.readyState > 1) {
            this.#public_socket = new CompatWebSocket(DERIV_PUBLIC_WS_URL);
            this.#public_socket.addEventListener('message', event => {
                this.dispatchEvent(new MessageEvent('message', { data: event.data }));
            });
        }
        const socket = this.#public_socket;
        if (socket.readyState === WebSocket.OPEN) {
            socket.send(raw);
        } else {
            socket.addEventListener('open', () => socket.send(raw), { once: true });
        }
    }

    addEventListener(type, listener, options) {
        if (type === 'message' && typeof listener === 'function') {
            const wrapped = event => listener.call(this, patched(event, this));
            this.#listeners.set(listener, wrapped);
            super.addEventListener(type, wrapped, options);
            return;
        }
        super.addEventListener(type, listener, options);
    }

    removeEventListener(type, listener, options) {
        if (type === 'message' && this.#listeners.has(listener)) {
            super.removeEventListener(type, this.#listeners.get(listener), options);
            this.#listeners.delete(listener);
            return;
        }
        super.removeEventListener(type, listener, options);
    }

    set onmessage(handler) {
        super.onmessage = handler ? event => handler.call(this, patched(event, this)) : null;
    }

    get onmessage() {
        return super.onmessage;
    }

    send(data) {
        if (this.#relay_market_data && typeof data === 'string') {
            try {
                const request = JSON.parse(data);
                if (!request.subscribe && MARKET_DATA_REQUESTS.some(key => request[key] !== undefined)) {
                    this.#sendViaPublicSocket(fixOutgoing(data));
                    return;
                }
            } catch {
                // Not JSON: send as it is below.
            }
        }
        super.send(fixOutgoing(data));
    }
}
