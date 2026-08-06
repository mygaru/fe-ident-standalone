import {$$glob} from "../src/glob";
import {runQueue} from '../src/queue';
import {PrebidContext} from "../src/prebidContext.ts";

$$glob.init = (partnerID: any) => {
    const ctx = new PrebidContext(partnerID);
    return ctx;
}

;(() => {
    // always init queue last
    runQueue()
})();
