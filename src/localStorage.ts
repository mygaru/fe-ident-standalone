const localStore = {
    ls: null,
    //@ts-ignore
    init(w = window) {
        try {
            this.ls = w.localStorage;
        } catch (e) {
        }
    },


    clean(key: string) {
        if (!this.ls) return null;
        delete this.ls[key];
    },

    get(key: string): string | null {
        if (!this.ls) return null;

        return this.ls.getItem(key);
    },

    set(key: string, data: string) {
        if (this.ls) {
            this.ls.setItem(key, data);
        }
    }
};

localStore.init();

export {localStore};
