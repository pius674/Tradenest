import React from 'react';
import {
    DERIV_PUBLIC_WS_URL,
    getAuthenticatedSocketUrl,
    getDerivSession,
    startDerivLogin,
} from '@/utils/deriv-oauth';

type TMarket = { underlying_symbol: string; underlying_symbol_name: string; market: string; exchange_is_open: number };
const TYPES: Record<string, [string, string][]> = {
    'Even/Odd': [['DIGITEVEN', 'Even'], ['DIGITODD', 'Odd']],
    'Over/Under': [['DIGITOVER', 'Over'], ['DIGITUNDER', 'Under']],
    'Rise/Fall': [['CALL', 'Rise'], ['PUT', 'Fall']],
};
const TABS = [
    ['🏠', 'Dashboard', '/#dashboard'],
    ['💱', 'Trade', '/manual'],
    ['⭕', 'D-Circles', '/#dcircles'],
    ['📈', 'Signals', '/#signals'],
    ['🤖', 'Bots', '/#bot_builder'],
];
const TEAL = '#00a79e';
const RED = '#cc2e3d';
const field: React.CSSProperties = {
    width: '100%', boxSizing: 'border-box', padding: 14, fontSize: 17, fontWeight: 700,
    background: '#1c222c', color: '#fff', border: '1px solid #2a3140', borderRadius: 10,
};
const card: React.CSSProperties = { background: '#161615', borderRadius: 12, padding: 12 };

const ManualTrade = ({ embedded = false }: { embedded?: boolean }) => {
    const session = getDerivSession();
    const account = session?.accounts.find(a => a.account_id === session.active_account_id);
    const currency = account?.currency ?? 'USD';
    const [symbol, setSymbol] = React.useState('1HZ100V');
    const [type, setType] = React.useState('Even/Odd');
    const [digit, setDigit] = React.useState(5);
    const [markets, setMarkets] = React.useState<TMarket[]>([]);
    const [quote_error, setQuoteError] = React.useState('');
    const barrier = type === 'Over/Under' ? { barrier: String(digit) } : {};
    const [ticks, setTicks] = React.useState('5');
    const [stake, setStake] = React.useState('10');
    const [prices, setPrices] = React.useState<number[]>([]);
    const [pip, setPip] = React.useState(2);
    const [payouts, setPayouts] = React.useState<Record<string, string>>({});
    const [balance, setBalance] = React.useState('');
    const [status, setStatus] = React.useState('');
    const [exit, setExit] = React.useState<{ spot: string; won: boolean } | null>(null);
    const [ready, setReady] = React.useState(false);
    const [busy, setBusy] = React.useState(false);
    const trade = React.useRef<WebSocket | null>(null);

    // Every market Deriv currently offers
    React.useEffect(() => {
        const ws = new WebSocket(DERIV_PUBLIC_WS_URL);
        ws.onopen = () => ws.send(JSON.stringify({ active_symbols: 'brief' }));
        ws.onmessage = event => {
            const data = JSON.parse(event.data);
            if (data.active_symbols) setMarkets(data.active_symbols);
            ws.close();
        };
        return () => ws.close();
    }, []);

    // Public connection: live digits
    React.useEffect(() => {
        setPrices([]);
        setStatus('');
        setExit(null);
        const ws = new WebSocket(DERIV_PUBLIC_WS_URL);
        ws.onopen = () =>
            ws.send(JSON.stringify({ ticks_history: symbol, count: 1000, end: 'latest', style: 'ticks', subscribe: 1 }));
        ws.onmessage = event => {
            const data = JSON.parse(event.data);
            if (data.error) return setStatus(data.error.message);
            const size = data.pip_size ?? data.tick?.pip_size;
            if (size !== undefined) setPip(Number(size));
            if (data.history) setPrices(data.history.prices.map(Number));
            if (data.tick) setPrices(old => [...old.slice(-999), Number(data.tick.quote)]);
            return undefined;
        };
        return () => ws.close();
    }, [symbol]);

    // Public connection: payout quotes
    React.useEffect(() => {
        setPayouts({});
        setQuoteError('');
        const amount = Number(stake);
        if (!(amount >= 0.5)) return undefined;
        const ws = new WebSocket(DERIV_PUBLIC_WS_URL);
        ws.onopen = () =>
            TYPES[type].forEach(([contract_type]) =>
                ws.send(JSON.stringify({
                    proposal: 1, amount, basis: 'stake', contract_type, currency,
                    duration: Number(ticks), duration_unit: 't', underlying_symbol: symbol, ...barrier,
                }))
            );
        ws.onmessage = event => {
            const data = JSON.parse(event.data);
            if (data.error) setQuoteError(data.error.message);
            if (data.proposal)
                setPayouts(old => ({
                    ...old,
                    [data.echo_req.contract_type]: Number(data.proposal.payout).toFixed(2),
                }));
        };
        return () => ws.close();
    }, [symbol, type, ticks, stake, currency, digit]);

    // Authenticated connection: balance and buying
    React.useEffect(() => {
        if (!account) return undefined;
        let closed = false;
        getAuthenticatedSocketUrl(account.account_id)
            .then(url => {
                if (closed) return;
                const ws = new WebSocket(url);
                trade.current = ws;
                ws.onopen = () => {
                    setReady(true);
                    ws.send(JSON.stringify({ balance: 1, subscribe: 1 }));
                };
                ws.onclose = () => {
                    if (closed) return;
                    setReady(false);
                    setStatus('Disconnected. Refresh and check your Deriv history.');
                };
                ws.onmessage = event => {
                    const data = JSON.parse(event.data);
                    if (data.error) {
                        setBusy(false);
                        setStatus(data.error.message);
                    } else if (data.balance) {
                        setBalance(`${Number(data.balance.balance).toFixed(2)} ${data.balance.currency}`);
                    } else if (data.buy) {
                        setStatus('Trade open...');
                        ws.send(JSON.stringify({
                            proposal_open_contract: 1, contract_id: data.buy.contract_id, subscribe: 1,
                        }));
                    } else if (data.proposal_open_contract?.is_sold) {
                        const contract = data.proposal_open_contract;
                        const profit = Number(contract.profit);
                        const spot = String(
                            contract.exit_tick_display_value ?? contract.exit_spot ?? contract.exit_tick ?? ''
                        );
                        setExit({ spot, won: profit > 0 });
                        setStatus(`${profit > 0 ? 'Won: +' : 'Lost: '}${profit.toFixed(2)} ${currency}`);
                        setBusy(false);
                    }
                };
            })
            .catch((e: Error) => setStatus(e.message));
        return () => {
            closed = true;
            trade.current?.close();
        };
    }, [account?.account_id]);

    const buy = (contract_type: string, label: string) => {
        const amount = Number(stake);
        if (!(amount >= 0.5)) return setStatus('Stake must be at least 0.50');
        // Real money always needs a confirmation
        if (account?.account_type !== 'demo' && !window.confirm(`REAL account: buy ${label} for ${amount} ${currency}?`))
            return undefined;
        setBusy(true);
        setExit(null);
        setStatus('Buying...');
        trade.current?.send(JSON.stringify({
            buy: '1',
            price: amount,
            parameters: {
                amount, basis: 'stake', contract_type, currency,
                duration: Number(ticks), duration_unit: 't', underlying_symbol: symbol, ...barrier,
            },
        }));
        return undefined;
    };

    const digits = prices.map(p => Number(p.toFixed(pip).slice(-1)));
    const shares = Array.from({ length: 10 }, (_, d) =>
        digits.length ? (digits.filter(x => x === d).length * 100) / digits.length : 0
    );
    const current = digits[digits.length - 1];
    const price = prices[prices.length - 1];
    const change = prices.length > 1 ? price - prices[prices.length - 2] : 0;

    return (
        <div style={{ height: embedded ? (window.innerWidth < 1280 ? 'calc(100vh - 115px)' : 'calc(100vh - 170px)') : '100vh', paddingBottom: embedded && window.innerWidth < 1280 ? 120 : 0, boxSizing: 'border-box', overflow: 'auto', background: '#0e0c0a', fontSize: 16 }}>
            {!embedded && (
                <React.Fragment>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, background: '#07182b' }}>
                <strong style={{ fontSize: 24, color: '#fff' }}>
                    Pro<span style={{ color: '#16a34a' }}>Traders</span>
                </strong>
                {account ? (
                    <div style={{ textAlign: 'right', color: '#fff' }}>
                        <small>{account.account_type.toUpperCase()}</small>
                        <div style={{ fontWeight: 700 }}>{balance || '...'}</div>
                    </div>
                ) : (
                    <button
                        onClick={() => startDerivLogin()}
                        style={{ background: '#7c3aed', color: '#fff', border: 0, borderRadius: 30, padding: '12px 24px', fontWeight: 700 }}
                    >
                        Log in
                    </button>
                )}
            </header>
            <nav style={{ display: 'flex', overflowX: 'auto', background: '#07182b' }}>
                {TABS.map(([icon, name, href]) => (
                    <a
                        key={name}
                        href={href}
                        style={{
                            flex: '1 0 76px', textAlign: 'center', padding: 10, color: '#fff', textDecoration: 'none',
                            fontSize: 13, fontWeight: 700, background: name === 'Trade' ? '#123a78' : 'transparent',
                        }}
                    >
                        <div style={{ fontSize: 20 }}>{icon}</div>
                        {name}
                    </a>
                ))}
            </nav>
                </React.Fragment>
            )}
            <main style={{ maxWidth: 440, margin: '12px auto', padding: 10, background: '#0e0c0a', borderRadius: 16, color: '#fff' }}>
                <div
                    aria-live='polite'
                    style={{
                        position: 'sticky', top: 0, zIndex: 2, marginBottom: 8, padding: 12, borderRadius: 10,
                        textAlign: 'center', fontWeight: 700, fontSize: exit ? 20 : 15,
                        background: exit ? (exit.won ? '#16a34a' : RED) : '#1c222c', color: exit ? '#fff' : '#fbbf24',
                        display: status || quote_error || !account ? 'block' : 'none',
                    }}
                >
                    {status || quote_error || (account ? '' : 'Log in to trade')}
                    {exit?.spot && <div style={{ fontSize: 14 }}>Exit point: {Number(exit.spot).toFixed(pip)}</div>}
                </div>
                <div style={card}>
                    <select style={field} value={symbol} disabled={busy} onChange={e => setSymbol(e.target.value)}>
                        {markets.length === 0 && <option value={symbol}>Loading markets...</option>}
                        {Array.from(new Set(markets.map(m => m.market))).map(group => (
                            <optgroup key={group} label={group.replace(/_/g, ' ').toUpperCase()}>
                                {markets
                                    .filter(m => m.market === group)
                                    .map(m => (
                                        <option key={m.underlying_symbol} value={m.underlying_symbol}>
                                            {m.underlying_symbol_name}
                                            {m.exchange_is_open ? '' : ' (closed)'}
                                        </option>
                                    ))}
                            </optgroup>
                        ))}
                    </select>
                    <div style={{ marginTop: 8, paddingLeft: 14, color: '#9ca3af' }}>
                        {price === undefined ? (
                            'Loading...'
                        ) : (
                            <React.Fragment>
                                {price.toFixed(pip)} {change >= 0 ? '+' : '-'} {Math.abs(change).toFixed(pip)} (
                                {((Math.abs(change) / price) * 100).toFixed(2)}%){' '}
                                <span style={{ color: change >= 0 ? TEAL : RED }}>{change >= 0 ? '▲' : '▼'}</span>
                            </React.Fragment>
                        )}
                    </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', rowGap: 22, padding: '18px 0 24px' }}>
                    {shares.map((share, d) => {
                        let ring = '#555';
                        if (digits.length && share === Math.max(...shares)) ring = TEAL;
                        if (digits.length && share === Math.min(...shares)) ring = RED;
                        const is_exit = !!exit?.spot && Number(Number(exit.spot).toFixed(pip).slice(-1)) === d;
                        const fill = is_exit ? (exit.won ? '#16a34a' : RED) : '#0e0c0a';
                        const size = d === current ? 66 : 58;
                        return (
                            <div key={d} style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', height: 66 }}>
                                <div
                                    style={{
                                        width: size, height: size, borderRadius: '50%', padding: 5, boxSizing: 'border-box',
                                        background: `conic-gradient(#222 0 130deg, ${ring} 130deg 230deg, #222 230deg)`,
                                    }}
                                >
                                    <div style={{ height: '100%', borderRadius: '50%', background: fill, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                                        <b style={{ fontSize: 18 }}>{d}</b>
                                        <span style={{ fontSize: 11, color: '#cbd5e1' }}>{share.toFixed(1)}%</span>
                                    </div>
                                </div>
                                {d === current && (
                                    <span style={{ position: 'absolute', bottom: -18, color: '#ff6444', fontSize: 14 }}>▲</span>
                                )}
                            </div>
                        );
                    })}
                </div>
                <div style={card}>
                    <select style={field} value={type} disabled={busy} onChange={e => {
                            setType(e.target.value);
                            setDigit(5);
                        }}>
                        {Object.keys(TYPES).map(name => (
                            <option key={name}>{name}</option>
                        ))}
                    </select>
                    {type === 'Over/Under' && (
                        <label style={{ display: 'block', marginTop: 8 }}>
                            Digit
                            <select style={field} value={digit} disabled={busy} onChange={e => setDigit(Number(e.target.value))}>
                                {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                                    <option key={n} value={n}>{n}</option>
                                ))}
                            </select>
                        </label>
                    )}
                    <div style={{ ...field, display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                        <select
                            aria-label='Ticks'
                            value={ticks}
                            onChange={e => setTicks(e.target.value)}
                            style={{ background: 'transparent', color: '#fff', border: 0, fontSize: 16 }}
                        >
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                                <option key={n} value={n} style={{ color: '#000' }}>{n} ticks</option>
                            ))}
                        </select>
                        <input
                            aria-label='Stake'
                            inputMode='decimal'
                            value={stake}
                            onChange={e => setStake(e.target.value)}
                            style={{ flex: 1, minWidth: 0, textAlign: 'right', background: 'transparent', color: '#fff', border: 0, fontSize: 18, fontWeight: 700 }}
                        />
                        <b>{currency}</b>
                        <span style={{ color: '#6b7280', fontWeight: 400 }}>Stake</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 10 }}>
                        {TYPES[type].map(([contract_type, label], i) => (
                            <button
                                key={contract_type}
                                disabled={!ready || busy}
                                onClick={() => buy(contract_type, label)}
                                style={{ background: i ? RED : TEAL, color: '#fff', border: 0, borderRadius: 10, padding: 0, overflow: 'hidden', opacity: ready && !busy ? 1 : 0.7 }}
                            >
                                <div style={{ fontSize: 20, fontWeight: 700, padding: 14 }}>{label}</div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 10px', background: 'rgba(0,0,0,.22)', fontSize: 13 }}>
                                    <span>Payout</span>
                                    <b>{payouts[contract_type] ?? '—'} {currency}</b>
                                </div>
                            </button>
                        ))}
                    </div>
                    <small>One tap buys on demo. Real accounts ask you to confirm.</small>
                </div>
            </main>
            <div style={{ margin: 12, padding: 12, borderRadius: 8, background: '#ffd600', color: '#222', textAlign: 'center', fontSize: 13 }}>
                Risk warning: trading is risky and you can lose your money. Nothing here is financial advice.
            </div>
        </div>
    );
};

export default ManualTrade;
