import { useEffect, useState } from 'react';
import { clearDerivSession, completeDerivLogin, startDerivLogin } from '@/utils/deriv-oauth';

const box: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    fontFamily: 'sans-serif',
    gap: 16,
    padding: 24,
    textAlign: 'center',
    // Fixed colours: the site's theme can turn the default text colour the same as the page background.
    backgroundColor: '#ffffff',
    color: '#111111',
};

const button: React.CSSProperties = {
    padding: '10px 24px',
    backgroundColor: '#ff444f',
    color: '#fff',
    border: 'none',
    borderRadius: 4,
    cursor: 'pointer',
    fontSize: 14,
};

let login_started = false;

/** /login — starts the Deriv OAuth redirect. Add ?signup=1 for the sign-up form. */
export const DerivLoginPage = () => {
    const [error, setError] = useState('');
    const [slow, setSlow] = useState(false);

    useEffect(() => {
        const slow_timer = setTimeout(() => setSlow(true), 8000);
        if (!login_started) {
            login_started = true;
            const signup = new URLSearchParams(window.location.search).get('signup') === '1';
            startDerivLogin({ signup }).catch((e: Error) => {
                login_started = false;
                setError(e?.message || 'Could not start the login.');
            });
        }
        return () => clearTimeout(slow_timer);
    }, []);

    const retry = () => {
        login_started = false;
        window.location.reload();
    };

    return (
        <div style={box}>
            <p>Taking you to Deriv…</p>
            {error && <p style={{ color: '#cc0000' }}>{error}</p>}
            {(error || slow) && (
                <>
                    {!error && <p>This is taking longer than usual. Check your internet connection.</p>}
                    <button style={button} onClick={retry}>
                        Try again
                    </button>
                    <button style={{ ...button, backgroundColor: '#555' }} onClick={() => window.location.assign('/')}>
                        Back to home
                    </button>
                </>
            )}
        </div>
    );
};

/** /callback — finishes the login after Deriv redirects back. */
export const DerivCallbackPage = () => {
    const [error, setError] = useState('');

    useEffect(() => {
        completeDerivLogin()
            .then(() => window.location.replace('/'))
            .catch((e: Error) => {
                clearDerivSession();
                setError(e.message || 'Login failed.');
            });
    }, []);

    if (error) {
        return (
            <div style={box}>
                <p style={{ color: '#cc0000' }}>{error}</p>
                <button style={button} onClick={() => window.location.assign('/login')}>
                    Try again
                </button>
                <button style={{ ...button, backgroundColor: '#555' }} onClick={() => window.location.assign('/')}>
                    Back to home
                </button>
            </div>
        );
    }

    return (
        <div style={box}>
            <p>Logging you in…</p>
        </div>
    );
};
