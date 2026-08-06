import {$$glob} from "../src/glob";
import {runQueue} from '../src/queue';
import {PartnerContext} from "../src/partnerContext.ts";
import {setGoogleSecureSignals} from "../src/googleSecureSignals.ts";

if ($$glob.instance) { // @ts-ignore
    return;
}

$$glob.init = (partnerID?: any) => {
    if ($$glob.instance) return $$glob.instance
    $$glob.instance = new PartnerContext(partnerID);
    return $$glob.instance
}

function specialRun() {
    setTimeout(() => {
        if ($$glob.instance) return;
        $$glob.instance = new PartnerContext();
        const ctx = $$glob.instance;

        const tokenPromise = ctx.ident();
        setGoogleSecureSignals(tokenPromise);
    }, 1)
}
;(() => {
    // always init queue last
    runQueue();
    specialRun();
})();
