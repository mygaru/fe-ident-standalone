type PossiblyEmptyID = string | null;

interface PBJS {
    cmd?: (() => void)[],
    mergeConfig: (data: any) => void
    getConfig: (key: string) => any

    triggerUserSyncs(): void;

    refreshUserIds(data: any): void;
}

const pbjsGlobalsCache: any = {};
const DEFAULT_SOURCE = 'mygaru.com';
const PUB_PROVIDED_MODULE_NAME = "pubProvidedId";

export function initPrebidIntegration() {
    // @ts-ignore
    createPbjsGlobalsProxy(window);
}

let cachedID: PossiblyEmptyID = null;

export function setIdIntoAllPbjs(id: PossiblyEmptyID) {
    if (!id) return;
    cachedID = id;
    for (const pbjsName in pbjsGlobalsCache) {
        setIdIntoPbjsInstance(pbjsGlobalsCache[pbjsName], id)
    }
}

function createPbjsGlobalsProxy(w: any) {
    const globals = w._pbjsGlobals || [];
    if (globals.length) {
        processNewPBGlobals(w)
    }
    const gpush = globals.push;
    globals.push = function (...args: string[]) {
        gpush.apply(globals, args)
        processNewPBGlobals(w)
    }
    w._pbjsGlobals = globals
}

function processNewPBGlobals(w: any) {
    try {
        const globals = w._pbjsGlobals || [];
        for (const globName of globals) {
            const pbjsInstance = w[globName]
            if (!pbjsGlobalsCache[globName]) {
                pbjsGlobalsCache[globName] = pbjsInstance

                if (cachedID) {
                    // possible problem here, there might be no id ready yet, when this is called
                    setIdIntoPbjsInstance(pbjsInstance, cachedID)
                }
            }

        }
    } catch (e) {

    }
}

type EID = {
    source: string
    uids: {
        id: string,
        atype: Number,
        ext?: {
            stype: 'dmp'
        }
    }[]
}

function getIdAsEid(id: string): EID {
    return {
        source: DEFAULT_SOURCE,
        uids: [{
            id: id,
            atype: 3,
            ext: {
                stype: "dmp"
            }

        }]
    }
}

function getPubProvidedIdConfig(id: string): UserIdModuleConfig {

    return {
        name: PUB_PROVIDED_MODULE_NAME,
        params: {
            eids: [getIdAsEid(id)]
        }
    }
}

type UserIdModuleConfig = {
    name: string,
    params?: {
        eids?: EID[]
    }
}
type UserSyncConfig = {
    userIds?: UserIdModuleConfig[]
}

function setIdIntoPbjsInstance(pbjsInstance: PBJS, id: PossiblyEmptyID) {
    if (!id) return
    pbjsInstance.cmd = pbjsInstance.cmd || [];
    pbjsInstance.cmd.push(() => {
        console.log('MYGARU setting uid', id)
        let existingConfig: UserSyncConfig | undefined = pbjsInstance.getConfig('userSync')
        existingConfig = existingConfig || {}
        const userIdConfigs: UserIdModuleConfig[] = (existingConfig.userIds = existingConfig.userIds || []);

        const pubProvidedConfig: UserIdModuleConfig | undefined = userIdConfigs.find(({name}) => name === PUB_PROVIDED_MODULE_NAME)
        if (pubProvidedConfig) {
            pubProvidedConfig.params = pubProvidedConfig.params || {}
            const eids = (pubProvidedConfig.params.eids = pubProvidedConfig.params.eids || [])
            let mygaruEid = eids.find(({source}) => source === DEFAULT_SOURCE);
            if (mygaruEid) {
                mygaruEid.uids[0].id = id;
            } else {
                eids.push(getIdAsEid(id))
            }
        } else {

            userIdConfigs.push(getPubProvidedIdConfig(id))
        }
        setPbjsConfig(pbjsInstance, existingConfig)

    })
}


function setPbjsConfig(pbjsInstance: PBJS, config: any) {
    pbjsInstance.mergeConfig({
        userSync: config
    });
    pbjsInstance.refreshUserIds({submoduleNames: [PUB_PROVIDED_MODULE_NAME]});

}

