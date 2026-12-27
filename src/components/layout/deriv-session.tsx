import React from 'react';
import Button from '@/components/shared_ui/button';
import { api_base } from '@/external/bot-skeleton/services/api/api-base';
import { clearDerivSession, setActiveDerivAccount, TDerivSession } from '@/utils/deriv-oauth';

type TDerivSessionProps = {
    session: TDerivSession;
};

/** Shows the account logged in through the new Deriv OAuth flow, with a switcher and log out. */
const DerivSession = ({ session }: TDerivSessionProps) => {
    const active = session.accounts.find(a => a.account_id === session.active_account_id) ?? session.accounts[0];

    const [live_balance, setLiveBalance] = React.useState<number | null>(null);

    // Ask the authenticated connection for the balance every few seconds
    React.useEffect(() => {
        const refresh = async () => {
            try {
                const response = (await api_base.api?.send({ balance: 1 })) as {
                    balance?: { balance?: number | string };
                };
                const value = response?.balance?.balance;
                if (value !== undefined) setLiveBalance(Number(value));
            } catch (error) {
                console.error('Could not refresh balance:', error);
            }
        };
        refresh();
        const timer = setInterval(refresh, 3000);
        return () => clearInterval(timer);
    }, [session.active_account_id]);

    const switchAccount = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setActiveDerivAccount(event.target.value);
        window.location.reload();
    };

    const logout = () => {
        clearDerivSession();
        window.location.replace(window.location.origin);
    };

    return (
        <div className='auth-actions' style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', lineHeight: 1.3 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                    <span
                        style={{
                            background: active?.account_type === 'demo' ? '#1b8a5a' : '#d9631e',
                            color: '#fff',
                            borderRadius: 4,
                            padding: '1px 6px',
                            fontWeight: 700,
                        }}
                    >
                        {active?.account_type?.toUpperCase()}
                    </span>
                    {session.accounts.length > 1 ? (
                        <select value={active?.account_id} onChange={switchAccount} aria-label='Deriv account'>
                            {session.accounts.map(account => (
                                <option key={account.account_id} value={account.account_id}>
                                    {account.account_type.toUpperCase()} {account.account_id}
                                </option>
                            ))}
                        </select>
                    ) : (
                        <span>{active?.account_id}</span>
                    )}
                </div>
                {active && (
                    <strong style={{ fontSize: 16 }}>
                        {Number(live_balance ?? active.balance ?? 0).toFixed(2)} {active.currency}
                    </strong>
                )}
            </div>
            <a href='/manual' style={{ fontWeight: 700 }}>
                Manual
            </a>
            <Button tertiary onClick={logout}>
                Log out
            </Button>
        </div>
    );
};

export default DerivSession;
