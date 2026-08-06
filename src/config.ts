import {localStore} from "./localStorage.ts";

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const LS_KEY = 'myg_otp';

export const defaults = {
    timeout: 0,
    cacheTTL: WEEK_MS,
} as const;

interface CachedEntry {
    id: string;
    carrier?: string;
    ts: number;
}

export function saveCachedId(id: string, carrier?: string): void {
    try {
        localStore.set(LS_KEY, JSON.stringify({id, carrier, ts: Date.now()} as CachedEntry));
    } catch (_) {}
}

export function getCachedEntry(ttl: number): {id: string, carrier?: string} | null {
    try {
        const raw = localStore.get(LS_KEY);
        if (!raw) return null;
        const entry: CachedEntry = JSON.parse(raw);
        if (Date.now() - entry.ts > ttl) return null;
        return {id: entry.id, carrier: entry.carrier};
    } catch (_) {
        return null;
    }
}