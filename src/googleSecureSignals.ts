// const NETWORK_CODE = '22862076376';

export function setGoogleSecureSignals(signalCollectorPromise: Promise<string>): void {
    try {
        window.googletag = window.googletag || {}

        if (!googletag.secureSignalProviders) googletag.secureSignalProviders = [];
        // googletag.secureSignalProviders.push({
        //     // todo Solve puzzle for adtelligent only ?! using ID instead of networkCode
        //     id: 'mygaru.com',
        //
        //     // todo ? how to dyncamically get network code from page
        //     collectorFunction: () => signalCollectorPromise
        // });
        // googletag.secureSignalProviders.push({
        //     id: 'adtelligent.com',
        //     collectorFunction: () => signalCollectorPromise
        // });
        // googletag.secureSignalProviders.push({
        //     id: 'eurtb.adtelligent.com',
        //     collectorFunction: () => signalCollectorPromise
        // });
        // googletag.secureSignalProviders.push({
        //     id: '388663.eurtb.adtelligent.com',
        //     collectorFunction: () => signalCollectorPromise
        // });
        // googletag.secureSignalProviders.push({
        //     id: 'mygaru',
        //     collectorFunction: () => signalCollectorPromise
        // });
        // googletag.secureSignalProviders.push({
        //     id: 'adtelligent',
        //     collectorFunction: () => signalCollectorPromise
        // });
        googletag.secureSignalProviders.push({
            id: 'mygaruID',
            collectorFunction: () => signalCollectorPromise
        });
    } catch (_) {

    }
}
