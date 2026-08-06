import fs from 'fs';
import path from 'path';

const BASE_PATH = "./dev/public";

function createSymlinkToShareDist(pathToPublic: string): void {
    try {
        fs.symlinkSync(path.join(process.cwd(), 'dist'), pathToPublic + '/dist')
    } catch (e) {
        // console.error(e);
        // console.log('unable to create symlink')
    }
}

function runStaticServer(): void {
    Bun.serve({
        port: 3000,
        async fetch(req) {
            const filePath = BASE_PATH + new URL(req.url).pathname;
            const file = Bun.file(filePath);
            return new Response(file);
        },
        error() {
            return new Response(null, {status: 404});
        },
    });
}

createSymlinkToShareDist(BASE_PATH)
runStaticServer();
