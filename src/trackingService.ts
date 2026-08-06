const TRACKING_URL = 'https://tracking.mygaru.com/ident/'

export enum REPORTING_RESOURCES {
    ID = 'id',
    SCRIPT = 'script',
}
interface TrackingSearchParams {
    domain: string;
    otp: string;
    ttems: number;
    i: string; // integration name   'myg-standalone' | 'bdm-hb' | 'hb-uid' | 'hb-rtd'
    err?: string;
    resource: REPORTING_RESOURCES;

}

interface TrackingOpts {
    otp: string;
    tteMS: number;
    error?: string;
    resource: REPORTING_RESOURCES;
}

function getHost() {
    try {
        // @ts-ignore
        return window.location.hostname;
    } catch (e) {
        return 'unknown.com';
    }
}
export let APP_NAME = 'myg-standalone';
export function setAppName(name: string) {
    APP_NAME = name;
}
export function track(opts: TrackingOpts,perfMetrics={}) {

    const params: TrackingSearchParams = {
        domain: getHost(),
        otp: opts.otp,
        ttems: opts.tteMS,
        err: opts.error ? opts.error : undefined,
        i: APP_NAME,
        resource: opts.resource,
        ...perfMetrics
    }
    const url = new URL(TRACKING_URL);
    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
            // URLSearchParams will handle encoding
            url.searchParams.append(key, String(value));
        }
    })
    fetch(url.toString(), {
        method: 'GET',
        credentials: 'include',
    }).catch(() => {
    })
}
