
import React, { useCallback, useEffect, useRef, useState } from 'react';

const DERIV_PUBLIC_WS =
    'wss://api.derivws.com/trading/v1/options/ws/public';

type Market = {
    underlying_symbol: string;
    underlying_symbol_name: string;
    market: string;
    subgroup?: string;
    submarket?: string;
    pip_size?: number;
    exchange_is_open?: number;
    is_trading_suspended?: number;
};

type Contract = {
    contract_type: string;
    contract_category?: string;
    barriers?: number;
    sentiment?: string;
    start_type?: string;
    expiry_type?: string;
    [key: string]: unknown;
};

type ApiResponse = {
    msg_type?: string;
    req_id?: number;
    error?: {
        code?: string;
        message?: string;
    };
    active_symbols?: Market[];
    contracts_for?: {
        available?: Contract[];
    };
};

type PendingRequest = {
    resolve: (value: ApiResponse) => void;
    reject: (error: Error) => void;
    timer: ReturnType<typeof setTimeout>;
    expectedType: string;
};

const CONTRACT_LABELS: Record<string, string> = {
    DIGITEVEN: 'Even',
    DIGITODD: 'Odd',
    DIGITOVER: 'Over',
    DIGITUNDER: 'Under',
    UPORDOWN: 'Rise / Fall',
    HIGHER: 'Higher',
    LOWER: 'Lower',
    RANGE: 'Range',
    EXPIRYRANGE: 'Expiry Range',
    CALL: 'Call',
    PUT: 'Put',
    ONETOUCH: 'One Touch',
    NOTOUCH: 'No Touch',
    DIGITMATCH: 'Matches',
    DIGITDIFF: 'Differs',
    RUNHIGH: 'Run High',
    RUNLOW: 'Run Low',
    MULTUP: 'Multiplier Up',
    MULTDOWN: 'Multiplier Down',
};

const FRIENDLY_GROUPS: Record<string, string> = {
    synthetic_index: 'Synthetic Indices',
    forex: 'Forex',
    indices: 'Indices',
    commodities: 'Commodities',
    stockindex: 'Stock Indices',
    cryptocurrency: 'Cryptocurrencies',
};

const MarketContractBrowser: React.FC = () => {
    const socketRef = useRef<WebSocket | null>(null);
    const pendingRef = useRef<Map<number, PendingRequest>>(new Map());
    const requestIdRef = useRef(0);
    const mountedRef = useRef(false);
    const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const reconnectAttemptsRef = useRef(0);

    const [connected, setConnected] = useState(false);
    const [loadingMarkets, setLoadingMarkets] = useState(false);
    const [loadingContracts, setLoadingContracts] = useState(false);
    const [markets, setMarkets] = useState<Market[]>([]);
    const [contracts, setContracts] = useState<Contract[]>([]);
    const [selectedSymbol, setSelectedSymbol] = useState('');
    const [search, setSearch] = useState('');
    const [marketFilter, setMarketFilter] = useState('all');
    const [error, setError] = useState('');

    const clearPending = useCallback(() => {
        pendingRef.current.forEach(request => {
            clearTimeout(request.timer);
            request.reject(new Error('Deriv connection closed.'));
        });

        pendingRef.current.clear();
    }, []);

    const sendRequest = useCallback(
        (payload: Record<string, unknown>, expectedType: string) => {
            const socket = socketRef.current;

            if (!socket || socket.readyState !== WebSocket.OPEN) {
                return Promise.reject(
                    new Error('Deriv connection is not ready.')
                );
            }

            const req_id = ++requestIdRef.current;

            return new Promise<ApiResponse>((resolve, reject) => {
                const timer = setTimeout(() => {
                    pendingRef.current.delete(req_id);
                    reject(new Error(`${expectedType} request timed out.`));
                }, 15000);

                pendingRef.current.set(req_id, {
                    resolve,
                    reject,
                    timer,
                    expectedType,
                });

                try {
                    socket.send(JSON.stringify({
                        ...payload,
                        req_id,
                    }));
                } catch {
                    clearTimeout(timer);
                    pendingRef.current.delete(req_id);
                    reject(new Error('Could not send Deriv API request.'));
                }
            });
        },
        []
    );

    const loadMarkets = useCallback(async () => {
        if (!socketRef.current || socketRef.current.readyState !== WebSocket.OPEN) {
            return;
        }

        setLoadingMarkets(true);
        setError('');

        try {
            const response = await sendRequest(
                { active_symbols: 'full' },
                'active_symbols'
            );

            const list = response.active_symbols;

            if (!Array.isArray(list)) {
                throw new Error('Deriv returned an invalid market list.');
            }

            const syntheticMarkets = list.filter(
                market => market.market === 'synthetic_index'
            );

            setMarkets(syntheticMarkets);

            if (syntheticMarkets.length === 0) {
                setError('No active synthetic markets were returned.');
            }
        } catch (err) {
            setError(
                err instanceof Error ? err.message : 'Could not load markets.'
            );
        } finally {
            setLoadingMarkets(false);
        }
    }, [sendRequest]);

    const loadContracts = useCallback(
        async (symbol: string) => {
            if (!symbol) {
                setContracts([]);
                return;
            }

            setLoadingContracts(true);
            setError('');
            setContracts([]);

            try {
                const response = await sendRequest(
                    { contracts_for: symbol },
                    'contracts_for'
                );

                const available = response.contracts_for?.available;

                if (!Array.isArray(available)) {
                    throw new Error(
                        'Deriv did not return available contracts for this market.'
                    );
                }

                setContracts(available);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : 'Could not load purchase conditions.'
                );
            } finally {
                setLoadingContracts(false);
            }
        },
        [sendRequest]
    );

    useEffect(() => {
        mountedRef.current = true;

        const connect = () => {
            if (!mountedRef.current) return;

            const socket = new WebSocket(DERIV_PUBLIC_WS);
            socketRef.current = socket;

            socket.onopen = () => {
                if (!mountedRef.current) return;

                reconnectAttemptsRef.current = 0;
                setConnected(true);
                setError('');
                void loadMarkets();
            };

            socket.onmessage = event => {
                let response: ApiResponse;

                try {
                    response = JSON.parse(event.data);
                } catch {
                    return;
                }

                if (response.msg_type === 'ping') return;

                const req_id = response.req_id;

                if (typeof req_id !== 'number') return;

                const pending = pendingRef.current.get(req_id);

                if (!pending) return;

                if (response.msg_type !== pending.expectedType) return;

                clearTimeout(pending.timer);
                pendingRef.current.delete(req_id);

                if (response.error) {
                    pending.reject(
                        new Error(
                            `${response.error.code || 'API error'}: ${
                                response.error.message || 'Request failed'
                            }`
                        )
                    );
                    return;
                }

                pending.resolve(response);
            };

            socket.onerror = () => {
                if (mountedRef.current) {
                    setError('Deriv WebSocket connection error.');
                }
            };

            socket.onclose = () => {
                if (!mountedRef.current) return;

                setConnected(false);
                clearPending();

                const attempt = reconnectAttemptsRef.current++;
                const delay = Math.min(1000 * Math.pow(2, attempt), 30000);

                reconnectTimerRef.current = setTimeout(connect, delay);
            };
        };

        connect();

        const pingTimer = setInterval(() => {
            const socket = socketRef.current;

            if (socket?.readyState === WebSocket.OPEN) {
                socket.send(JSON.stringify({ ping: 1 }));
            }
        }, 30000);

        return () => {
            mountedRef.current = false;

            clearInterval(pingTimer);

            if (reconnectTimerRef.current) {
                clearTimeout(reconnectTimerRef.current);
            }

            clearPending();

            const socket = socketRef.current;
            socketRef.current = null;

            if (socket) {
                socket.onclose = null;
                socket.close();
            }
        };
    }, [clearPending, loadMarkets]);

    useEffect(() => {
        if (connected && selectedSymbol) {
            void loadContracts(selectedSymbol);
        }
    }, [connected, selectedSymbol, loadContracts]);

    const categories = Array.from(
        new Set(markets.map(market => market.submarket || 'other'))
    );

    const filteredMarkets = markets.filter(market => {
        const matchesSearch =
            market.underlying_symbol_name
                .toLowerCase()
                .includes(search.toLowerCase()) ||
            market.underlying_symbol
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesCategory =
            marketFilter === 'all' ||
            market.submarket === marketFilter;

        return matchesSearch && matchesCategory;
    });

    const displayContract = (contract: Contract) =>
        CONTRACT_LABELS[contract.contract_type] ||
        contract.contract_type.replace(/_/g, ' ');

    return (
        <div className="market-browser">
            <style>{`
                .market-browser {
                    background: #101827;
                    color: #f1f5f9;
                    padding: 20px;
                    border-radius: 14px;
                    font-family: Arial, sans-serif;
                    width: 100%;
                    box-sizing: border-box;
                }
                .market-browser h2,
                .market-browser h3 {
                    margin-top: 0;
                }
                .market-status {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-bottom: 16px;
                    font-size: 13px;
                    color: #cbd5e1;
                }
                .market-dot {
                    width: 9px;
                    height: 9px;
                    border-radius: 50%;
                    background: #ef4444;
                }
                .market-dot.online {
                    background: #22c55e;
                }
                .market-browser input,
                .market-browser select {
                    width: 100%;
                    padding: 12px;
                    margin-bottom: 12px;
                    background: #1e293b;
                    color: white;
                    border: 1px solid #334155;
                    border-radius: 8px;
                    box-sizing: border-box;
                }
                .market-browser button {
                    padding: 10px 14px;
                    background: #2563eb;
                    color: white;
                    border: 0;
                    border-radius: 8px;
                    cursor: pointer;
                }
                .market-browser button:disabled {
                    opacity: .5;
                    cursor: not-allowed;
                }
                .market-list,
                .contract-list {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                    gap: 10px;
                    margin: 12px 0 22px;
                }
                .market-item,
                .contract-item {
                    background: #1e293b;
                    border: 1px solid #334155;
                    border-radius: 9px;
                    padding: 13px;
                    color: white;
                    text-align: left;
                    cursor: pointer;
                }
                .market-item.selected {
                    border: 1px solid #3b82f6;
                    background: #172f54;
                }
                .market-item small,
                .contract-item small {
                    display: block;
                    color: #94a3b8;
                    margin-top: 6px;
                }
                .contract-item {
                    cursor: default;
                }
                .market-error {
                    background: #451a1a;
                    border: 1px solid #991b1b;
                    padding: 12px;
                    border-radius: 8px;
                    color: #fecaca;
                    margin: 12px 0;
                }
                .market-empty {
                    color: #94a3b8;
                    padding: 15px 0;
                }
            `}</style>

            <h2>TradeNest Market Scanner</h2>

            <div className="market-status">
                <span className={`market-dot ${connected ? 'online' : ''}`} />
                {connected ? 'Deriv connected' : 'Connecting to Deriv...'}
                <span>• {markets.length} synthetic markets</span>
            </div>

            {error && (
                <div className="market-error" role="alert">
                    {error}
                </div>
            )}

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button
                    onClick={() => void loadMarkets()}
                    disabled={!connected || loadingMarkets}
                >
                    {loadingMarkets ? 'Loading...' : 'Refresh Markets'}
                </button>
            </div>

            <h3 style={{ marginTop: 22 }}>1. Select Synthetic Market</h3>

            <input
                type="search"
                placeholder="Search Volatility 75, Boom 1000, Step..."
                value={search}
                onChange={event => setSearch(event.target.value)}
            />

            <select
                value={marketFilter}
                onChange={event => setMarketFilter(event.target.value)}
            >
                <option value="all">All synthetic categories</option>
                {categories.map(category => (
                    <option key={category} value={category}>
                        {category.replace(/_/g, ' ')}
                    </option>
                ))}
            </select>

            <div className="market-list">
                {filteredMarkets.map(market => (
                    <button
                        key={market.underlying_symbol}
                        className={`market-item ${
                            selectedSymbol === market.underlying_symbol
                                ? 'selected'
                                : ''
                        }`}
                        onClick={() =>
                            setSelectedSymbol(market.underlying_symbol)
                        }
                    >
                        <strong>{market.underlying_symbol_name}</strong>
                        <small>{market.underlying_symbol}</small>
                        <small>
                            {market.is_trading_suspended
                                ? 'Trading suspended'
                                : 'Market status available'}
                        </small>
                    </button>
                ))}
            </div>

            {filteredMarkets.length === 0 && !loadingMarkets && (
                <p className="market-empty">
                    No matching synthetic markets found.
                </p>
            )}

            <h3>2. Available Purchase Conditions</h3>

            {!selectedSymbol && (
                <p className="market-empty">
                    Select a market to retrieve its available contracts.
                </p>
            )}

            {selectedSymbol && (
                <p style={{ color: '#93c5fd', fontSize: 13 }}>
                    Selected: {selectedSymbol}
                </p>
            )}

            {loadingContracts && (
                <p className="market-empty">Loading available contracts...</p>
            )}

            {!loadingContracts && contracts.length > 0 && (
                <div className="contract-list">
                    {contracts.map((contract, index) => (
                        <div
                            className="contract-item"
                            key={`${contract.contract_type}-${index}`}
                        >
                            <strong>{displayContract(contract)}</strong>
                            <small>API type: {contract.contract_type}</small>
                            {contract.contract_category && (
                                <small>
                                    Category: {contract.contract_category}
                                </small>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {!loadingContracts &&
                selectedSymbol &&
                contracts.length === 0 &&
                !error && (
                    <p className="market-empty">
                        No available contracts returned for this symbol.
                    </p>
                )}

            <p style={{ color: '#94a3b8', fontSize: 12 }}>
                Read-only market discovery. No trades or purchases are placed.
            </p>
        </div>
    );
};

export default MarketContractBrowser;
