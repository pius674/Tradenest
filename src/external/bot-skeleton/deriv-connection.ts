
const PUBLIC_URL =
    'wss://api.derivws.com/trading/v1/options/ws/public';

type PendingRequest = {
    resolve: (data: any) => void;
    reject: (error: Error) => void;
    timeout: ReturnType<typeof setTimeout>;
};

export class DerivConnection {
    private socket: WebSocket | null = null;
    private nextRequestId = 1;
    private pending = new Map<number, PendingRequest>();

    connect(): Promise<void> {
        return new Promise((resolve, reject) => {
            if (this.socket?.readyState === WebSocket.OPEN) {
                resolve();
                return;
            }

            const socket = new WebSocket(PUBLIC_URL);
            this.socket = socket;

            socket.onopen = () => resolve();

            socket.onerror = () => {
                reject(new Error('Deriv connection failed'));
            };

            socket.onmessage = event => {
                const data = JSON.parse(event.data);

                if (data.req_id && this.pending.has(data.req_id)) {
                    const request = this.pending.get(data.req_id)!;
                    clearTimeout(request.timeout);
                    this.pending.delete(data.req_id);

                    if (data.error) {
                        request.reject(
                            new Error(data.error.message || 'Deriv API error')
                        );
                    } else {
                        request.resolve(data);
                    }
                }
            };

            socket.onclose = () => {
                this.socket = null;

                this.pending.forEach(request => {
                    clearTimeout(request.timeout);
                    request.reject(new Error('Connection closed'));
                });

                this.pending.clear();
            };
        });
    }

    request(payload: Record<string, unknown>): Promise<any> {
        if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
            return Promise.reject(new Error('Connect to Deriv first'));
        }

        const req_id = this.nextRequestId++;

        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                this.pending.delete(req_id);
                reject(new Error('Deriv request timed out'));
            }, 15000);

            this.pending.set(req_id, { resolve, reject, timeout });

            this.socket!.send(JSON.stringify({
                ...payload,
                req_id,
            }));
        });
    }

    disconnect(): void {
        this.socket?.close();
        this.socket = null;
    }
}
