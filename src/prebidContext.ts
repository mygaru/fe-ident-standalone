import {initPrebidIntegration, setIdIntoAllPbjs} from "./prebidIdSetter.ts";
import {PartnerContext, IdentOpts, IdentV2Result} from "./partnerContext.ts";

export class PrebidContext extends PartnerContext {
    constructor(partnerId: string) {
        super(partnerId);
        initPrebidIntegration()
    }

    identV2(opts?: IdentOpts): Promise<IdentV2Result> {
        return super.identV2(opts)
            .then((result) => {
                setIdIntoAllPbjs(result.otp)
                return result;
            })
    }
}
