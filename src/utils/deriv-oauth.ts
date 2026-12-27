/**
 * Deriv OAuth 2.0 (Authorization Code + PKCE) for the new Deriv API
 * (auth.deriv.com / api.derivws.com).
 *
 * Token exchange and REST calls go through this project's own Express server
 * (`/api/deriv/*`, see server/index.js) because Deriv requires the code
 * exchange to happen on a backend, not in the browser.
 */

// Public identifier of your OAuth app (not a secret). Register it at developers.deriv.com → Apps.
export const DERIV_CLIENT_ID = '35gHd4aCNbPi1IbUvinvs';

export const DERIV_AUTH_URL = 'https://auth.deriv.com/oauth2/auth';
const API_BASE_URL = '';
export const DERIV_PUBLIC_WS_URL = 'wss://api.derivws.com/trading/v1/options/ws/public';

const OAUTH_SCOPE = 'trade';
const SESSION_KEY = 'deriv_oauth_session';
const VERIFIER_KEY = 'deriv_pkce_verifier';
const STATE_KEY = 'deriv_oauth_state';

export type TDerivAccount = {
    account_id: string;
    account_type: 'demo' | 'real';
    balance: number;
    currency: string;
    group?: string;
    status?: string;
};

export type TDerivSession = {
    access_token: string;
    expires_at: number;
    accounts: TDerivAccount[];
    active_account_id: string;
};

export const getRedirectUri = () => `${window.location.origin}/callback`;

const base64Url = (bytes: Uint8Array) =>
    btoa(String.fromCharCode(...Array.from(bytes)))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');

const randomString = (length: number) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
    const bytes = crypto.getRandomValues(new Uint8Array(length));
    return Array.from(bytes)
        .map(b => chars[b % chars.length])
        .join('');
};

const createChallenge = async (verifier: string) => {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
    return base64Url(new Uint8Array(digest));
};

/** Sends the user to Deriv to log in (or sign up). */
export const startDerivLogin = async ({ signup = false }: { signup?: boolean } = {}) => {
    const verifier = randomString(64);
    const state = randomString(24);
    const challenge = await createChallenge(verifier);

    sessionStorage.setItem(VERIFIER_KEY, verifier);
    sessionStorage.setItem(STATE_KEY, state);

    const url = new URL(DERIV_AUTH_URL);
    url.searchParams.set('response_type', 'code');
    url.searchParams.set('client_id', DERIV_CLIENT_ID);
    url.searchParams.set('redirect_uri', getRedirectUri());
    url.searchParams.set('scope', OAUTH_SCOPE);
    url.searchParams.set('state', state);
    url.searchParams.set('code_challenge', challenge);
    url.searchParams.set('code_challenge_method', 'S256');
    if (signup) url.searchParams.set('prompt', 'registration');

    window.location.assign(url.toString());
};

const readJson = async (response: Response) => {
    try {
        return await response.json();
    } catch {
        return null;
    }
};

const extractAccounts = (payload: unknown): TDerivAccount[] => {
    const data = (payload as { data?: unknown })?.data ?? payload;
    return Array.isArray(data) ? (data as TDerivAccount[]) : [];
};

export const fetchDerivAccounts = async (accessToken: string): Promise<TDerivAccount[]> => {
   const response = await fetch(`${API_BASE_URL}/api/deriv/accounts`, {
        headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!response.ok) throw new Error(`Could not load your Deriv accounts (HTTP ${response.status}).`);
    return extractAccounts(await readJson(response));
};

/** Reads the stored session. Returns null when logged out or expired. */
export const getDerivSession = (): TDerivSession | null => {
    try {
        const raw = localStorage.getItem(SESSION_KEY);
        if (!raw) return null;
        const session = JSON.parse(raw) as TDerivSession;
        if (!session?.access_token || Date.now() >= session.expires_at) {
            localStorage.removeItem(SESSION_KEY);
            return null;
        }
        return session;
    } catch {
        return null;
    }
};

export const clearDerivSession = () => {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(VERIFIER_KEY);
    sessionStorage.removeItem(STATE_KEY);
};

export const setActiveDerivAccount = (accountId: string) => {
    const session = getDerivSession();
    if (!session || !session.accounts.some(a => a.account_id === accountId)) return;
    localStorage.setItem(SESSION_KEY, JSON.stringify({ ...session, active_account_id: accountId }));
};

let callbackPromise: Promise<TDerivSession> | null = null;

/**
 * Runs on /callback: checks state, exchanges the code (via our server),
 * loads the accounts, stores the session. Safe to call twice (React strict mode).
 */
export const completeDerivLogin = (): Promise<TDerivSession> => {
    if (callbackPromise) return callbackPromise;

    callbackPromise = (async () => {
        const params = new URLSearchParams(window.location.search);
        const error = params.get('error');
        if (error) throw new Error(params.get('error_description') || `Deriv returned an error: ${error}`);

        const code = params.get('code');
        const state = params.get('state');
        const savedState = sessionStorage.getItem(STATE_KEY);
        const verifier = sessionStorage.getItem(VERIFIER_KEY);

        if (!code || !state) throw new Error('Missing login details in the address. Start the login again.');
        if (!savedState || state !== savedState) throw new Error('Login check failed (state mismatch). Start again.');
        if (!verifier) throw new Error('Login session was lost. Start the login again.');

        const tokenResponse = await fetch('/api/deriv/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                client_id: DERIV_CLIENT_ID,
                code,
                code_verifier: verifier,
                redirect_uri: getRedirectUri(),
            }),
        });
        const token = await readJson(tokenResponse);
        if (!tokenResponse.ok || !token?.access_token) {
            throw new Error(
                token?.error_description || token?.error || `Token exchange failed (HTTP ${tokenResponse.status}).`
            );
        }

        sessionStorage.removeItem(VERIFIER_KEY);
        sessionStorage.removeItem(STATE_KEY);

        const accounts = await fetchDerivAccounts(token.access_token);
        const preferred = accounts.find(a => a.account_type === 'demo' && a.status !== 'inactive') ?? accounts[0];

        const session: TDerivSession = {
            access_token: token.access_token,
            expires_at: Date.now() + (Number(token.expires_in) || 3600) * 1000,
            accounts,
            active_account_id: preferred?.account_id ?? '',
        };
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        return session;
    })();

    return callbackPromise;
};

/**
 * Stage 2 helper: one-time authenticated WebSocket URL for an account
 * (demo or real endpoint is chosen by Deriv from the account id).
 */
export const getAuthenticatedSocketUrl = async (accountId: string): Promise<string> => {
    const session = getDerivSession();
    if (!session) throw new Error('Not logged in.');
  const response = await fetch(`${API_BASE_URL}/api/deriv/accounts/${encodeURIComponent(accountId)}/otp`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${session.access_token}` },
    });
    const body = await readJson(response);
    const url = body?.data?.url;
    if (!response.ok || !url) throw new Error(`Could not get a trading connection (HTTP ${response.status}).`);
    return url as string;
};
