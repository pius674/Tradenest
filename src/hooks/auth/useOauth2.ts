import { useState } from 'react';
import { useEffect } from 'react';
import Cookies from 'js-cookie';
import { loginUrl } from '@/components/shared/utils/login/login';
import RootStore from '@/stores/root-store';
import { clearAuthData } from '@/utils/auth-utils';
import { Analytics } from '@deriv-com/analytics';

/**
 * Login and logout for the new Deriv OAuth 2.0 (PKCE) flow.
 *
 * `oAuthLogout` clears legacy auth data and returns to the home page. (The new Deriv session is
 * cleared by the Log out button in header/deriv-session.tsx, so stray API errors can't log users out.)
 * `retriggerOAuth2Login` sends the user through the Deriv login again (for example after the token expires).
 * `isSingleLoggingIn` is kept for the header's loading state and is always false now.
 */
export const useOauth2 = ({
    handleLogout,
    client,
}: {
    handleLogout?: () => Promise<void>;
    client?: RootStore['client'];
} = {}) => {
    const [isSingleLoggingIn, setIsSingleLoggingIn] = useState(false);

    useEffect(() => {
        window.addEventListener('unhandledrejection', event => {
            if (event?.reason?.error?.code === 'InvalidToken') {
                setIsSingleLoggingIn(false);
            }
        });
    }, []);

    const logoutHandler = async () => {
        client?.setIsLoggingOut(true);
        try {
            await (handleLogout ?? (() => Promise.resolve()))();
            await client?.logout().catch(err => {
                // eslint-disable-next-line no-console
                console.error('Error during logout:', err);
            });
            Analytics.reset();
        } catch (error) {
            // eslint-disable-next-line no-console
            console.error(error);
        } finally {
            Cookies.set('logged_state', 'false', { path: '/' });
            clearAuthData(false);
            window.location.replace(window.location.origin);
        }
    };

    const retriggerOAuth2Login = async () => {
        window.location.replace(loginUrl());
    };

    return { oAuthLogout: logoutHandler, retriggerOAuth2Login, isSingleLoggingIn };
};
