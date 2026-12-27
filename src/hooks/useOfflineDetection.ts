import { useEffect,useState } from 'react';

interface OfflineState {
    isOnline: boolean;
    isOffline: boolean;
    wasOffline: boolean;
    connectionType: string | null;
}

// Windows sometimes reports "no internet" (navigator.onLine === false) while pages still load fine, for example on a
// hotspot or a network without a detected internet connection. When that happens, a real request to this
// site decides whether we are really offline.
const canReachServer = async () => {
    try {
        const response = await fetch(`/manifest.json?ping=${Date.now()}`, { cache: 'no-store' });
        return response.ok;
    } catch {
        return false;
    }
};

export const useOfflineDetection = () => {
    // Starts as online: if the browser says otherwise it is double-checked below.
    const [offlineState, setOfflineState] = useState<OfflineState>({
        isOnline: true,
        isOffline: false,
        wasOffline: false,
        connectionType: null,
    });

    useEffect(() => {
        let is_active = true;

        const updateOnlineStatus = async () => {
            let isOnline = navigator.onLine;
            if (!isOnline) isOnline = await canReachServer();
            if (!is_active) return;
            setOfflineState(prev => ({
                isOnline,
                isOffline: !isOnline,
                wasOffline: prev.isOffline || !isOnline,
                connectionType: getConnectionType(),
            }));
        };

        const getConnectionType = (): string | null => {
            const connection =
                (navigator as any).connection ||
                (navigator as any).mozConnection ||
                (navigator as any).webkitConnection;

            return connection ? connection.effectiveType || connection.type : null;
        };

        // Initial setup
        updateOnlineStatus();

        // While the browser says offline, look again every 10 seconds.
        const recheck = setInterval(() => {
            if (!navigator.onLine) updateOnlineStatus();
        }, 10000);

        // Add event listeners
        window.addEventListener('online', updateOnlineStatus);
        window.addEventListener('offline', updateOnlineStatus);

        // Listen for connection changes if supported
        const connection =
            (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;

        if (connection) {
            connection.addEventListener('change', updateOnlineStatus);
        }

        // Cleanup
        return () => {
            is_active = false;
            clearInterval(recheck);
            window.removeEventListener('online', updateOnlineStatus);
            window.removeEventListener('offline', updateOnlineStatus);

            if (connection) {
                connection.removeEventListener('change', updateOnlineStatus);
            }
        };
    }, []);

    return offlineState;
};

// Simple hook for just online/offline status
export const useOnlineStatus = () => {
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const updateStatus = () => setIsOnline(navigator.onLine);

        window.addEventListener('online', updateStatus);
        window.addEventListener('offline', updateStatus);

        return () => {
            window.removeEventListener('online', updateStatus);
            window.removeEventListener('offline', updateStatus);
        };
    }, []);

    return isOnline;
};

export default useOfflineDetection;
