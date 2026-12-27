import { isStorageSupported } from '../storage/storage';

// Login and sign-up both start at our own /login page, which builds the Deriv
// OAuth (PKCE) request. See src/utils/deriv-oauth.ts.
export const loginUrl = () => `${window.location.origin}/login`;

export const signupUrl = () => `${window.location.origin}/login?signup=1`;

export const redirectToLogin = (is_logged_in: boolean, _language?: string, redirect_delay = 0) => {
    if (!is_logged_in && isStorageSupported(sessionStorage)) {
        setTimeout(() => {
            window.location.href = loginUrl();
        }, redirect_delay);
    }
};

export const redirectToSignUp = () => {
    window.location.href = signupUrl();
};
