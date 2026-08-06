import {getMygaruResponse} from "./idService";
import {setGoogleSecureSignals} from "./googleSecureSignals.ts";
import {defaults, saveCachedId, getCachedEntry} from "./config.ts";

export interface IdentOpts {
    emitSecureSignals?: boolean;
    timeout?: number;
    cacheTTL?: number;
    igraph?: Record<string, string>;
}

export interface IdentV2Result {
    otp: string;
    carrier: string;
}

export class PartnerContext {
    partnerId?: string;
    token: string;
    carrier: string;
    initPromiseCache: Promise<IdentV2Result> | null = null;

    constructor(partnerId?: string) {
        this.partnerId = partnerId;
        this.token = '';
        this.carrier = '';
        return this;
    }

    identV2(opts: IdentOpts = {}): Promise<IdentV2Result> {
        const {emitSecureSignals, timeout = defaults.timeout, cacheTTL = defaults.cacheTTL, igraph} = opts;
        if (!this.initPromiseCache) {
            this.initPromiseCache = getMygaruResponse(this.partnerId, igraph)
                .then((resp) => {
                    this.token = resp.otp;
                    this.carrier = resp.carrier;
                    saveCachedId(resp.otp, resp.carrier);
                    return resp;
                });
        }
        if (emitSecureSignals) {
            setGoogleSecureSignals(
                this.initPromiseCache.then(function (r) { return r.otp; })
            )
        }

        if (this.token) return Promise.resolve({otp: this.token, carrier: this.carrier});
        if (!timeout) return this.initPromiseCache;

        return Promise.race([
            this.initPromiseCache.catch(function () {
                var cached = getCachedEntry(cacheTTL);
                if (cached) return {otp: cached.id, carrier: cached.carrier || ''};
                throw new Error('ident: no cached ID available');
            }),
            new Promise<IdentV2Result>(function (resolve, reject) {
                setTimeout(function () {
                    var cached = getCachedEntry(cacheTTL);
                    if (cached) resolve({otp: cached.id, carrier: cached.carrier || ''});
                    else reject(new Error('ident: timeout, no cached ID available'));
                }, timeout);
            })
        ]);
    }

    ident(opts: IdentOpts = {}): Promise<string> {
        return this.identV2(opts).then(function (r) { return r.otp; });
    }

    emitSecureSignals() {
        if (!this.initPromiseCache) {
            throw new Error('ident must be called first')
        }
        setGoogleSecureSignals(
            this.initPromiseCache.then(function (r) { return r.otp; })
        )
    }
}
