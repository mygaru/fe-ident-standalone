import {PartnerContext} from "./partnerContext.ts";
declare const window: Window & { mygaru?: MygaruGlob };

interface MygaruGlob {
    init: (partnerID: string, appName?: string) => PartnerContext,
    cmd: (() => void)[],
    instance?: PartnerContext
}


window.mygaru = window.mygaru || ({} as MygaruGlob);
export const $$glob = window.mygaru
