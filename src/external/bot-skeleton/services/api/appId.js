import { getAppId, getSocketURL } from '@/components/shared';
import { website_name } from '@/utils/site-config';
import DerivAPIBasic from '@deriv/deriv-api/dist/DerivAPIBasic';
import { getInitialLanguage } from '@deriv-com/translations';
import { DERIV_PUBLIC_WS_URL, getAuthenticatedSocketUrl, getDerivSession } from '@/utils/deriv-oauth';
import APIMiddleware from './api-middleware';
import { CompatWebSocket } from './deriv-compat-socket';

// The old Deriv socket (blue.derivws.com) now refuses connections (error 530), so charts, ticks and the
// Bot Builder's market data connect to Deriv's current public market-data socket instead.
export const generateDerivApiInstance = () => {
    const deriv_socket = new CompatWebSocket(DERIV_PUBLIC_WS_URL);
    const deriv_api = new DerivAPIBasic({
        connection: deriv_socket,
        middleware: new APIMiddleware({}),
    });
    return deriv_api;
};

/**
 * Stage 2: connection for users logged in through the new Deriv OAuth flow.
 * Deriv issues a one-time URL (valid for about 2 minutes) per account, so every new connection
 * asks our server for a fresh one. The URL already carries the login, so no `authorize` call is needed.
 */
export const generateAuthenticatedDerivApiInstance = async account_id => {
    const socket_url = await getAuthenticatedSocketUrl(account_id);
    const deriv_socket = new CompatWebSocket(socket_url, { relayMarketData: true });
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
    const deriv_session = getDerivSession();
    if (deriv_session?.access_token) return deriv_session.access_token;
    const token = localStorage.getItem('authToken');
    if (token && token !== 'null') return token;
    return null;
};

export const V2GetActiveClientId = () => {
    const deriv_session = getDerivSession();
    if (deriv_session?.active_account_id) return deriv_session.active_account_id;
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
