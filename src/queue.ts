import {$$glob} from './glob';

$$glob.cmd = $$glob.cmd || [];
$$glob.cmd.push = execQ;

type CB = () => void;
function execQ(...callBacks: CB[]): number {
    callBacks.forEach((callback) => {
        try {
            callback && callback()
        } catch (e) {
            console.error('Error executing que function', e);
        }

    });
    return callBacks.length;
}

export function runQueue() {
    if ($$glob.cmd.length) {
        for (let i = 0; i < $$glob.cmd.length; i++) {
            const cbI = $$glob.cmd[i];
            if(cbI && typeof cbI === 'function'){
                execQ(cbI);
            }
        }
    }
}
