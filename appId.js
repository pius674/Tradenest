import { DERIV_PUBLIC_WS_URL, getAuthenticatedSocketUrl, getDerivSession } from '@/utils/deriv-oauth';
import DerivAPIBasic from '@deriv/deriv-api/dist/DerivAPIBasic';
import APIMiddleware from './api-middleware';
import { debugLog, NewApiSocket } from './new-api-socket';

/** Public market-data connection (new Deriv API). Needs no login. */
export const generateDerivApiInstance = () => {
    const deriv_socket = new NewApiSocket(DERIV_PUBLIC_WS_URL, null);
    return new DerivAPIBasic({
        connection: deriv_socket,
        middleware: new APIMiddleware({}),
    });
};

/**
 * Trading connection for the account chosen in the new Deriv OAuth session.
 * Gets a one-time authenticated socket URL (valid 120 s, single use), so this must be
 * called again for every new connection.
 */
export const generateAuthenticatedDerivApiInstance = async () => {
    const session = getDerivSession();
    if (!session?.active_account_id) throw new Error('Not logged in.');
    debugLog('**', `requesting trading connection for ${session.active_account_id}`);
    // Do not wait forever: a stuck request would freeze the whole bot page.
    const socket_url = await Promise.race([
        getAuthenticatedSocketUrl(session.active_account_id),
        new Promise((_, reject) =>
            setTimeout(() => reject(new Error('Timed out getting the trading connection (12 s).')), 12000)
        ),
    ]);
    debugLog('**', 'trading connection link received');
    const deriv_socket = new NewApiSocket(socket_url, session);
    return new DerivAPIBasic({
        connection: deriv_socket,
        middleware: new APIMiddleware({}),
    });
};

export const getLoginId = () => {
    const login_id = localStorage.getItem('active_loginid');
    if (login_id && login_id !== 'null') return login_id;
    return null;
};

export const V2GetActiveToken = () => {
    // New Deriv OAuth session first, then the legacy token.
    const session = getDerivSession();
    if (session?.access_token) return session.access_token;
    const token = localStorage.getItem('authToken');
    if (token && token !== 'null') return token;
    return null;
};

export const V2GetActiveClientId = () => {
    const session = getDerivSession();
    if (session?.active_account_id) return session.active_account_id;

    const token = V2GetActiveToken();

    if (!token) return null;
    const account_list = JSON.parse(localStorage.getItem('accountsList'));
    if (account_list && account_list !== 'null') {
        const active_clientId = Object.keys(account_list).find(key => account_list[key] === token);
        return active_clientId;
    }
    return null;
};

export const getToken = () => {
    const active_loginid = getLoginId();
    const client_accounts = JSON.parse(localStorage.getItem('accountsList')) ?? undefined;
    const active_account = (client_accounts && client_accounts[active_loginid]) || {};
    return {
        token: active_account ?? undefined,
        account_id: active_loginid ?? undefined,
    };
};
