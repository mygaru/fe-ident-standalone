import { version } from './package.json';

function build(entries: Record<string, string>, outdir: string) {
    Object.entries(entries).forEach(([entryName, outFileName]) => {
        Bun.build({
            entrypoints: [`./entrypoints/${entryName}.ts`],
            target: 'browser',
            format: 'iife',
            minify: true,
            sourcemap: 'none',
            naming: `${outFileName}.js`,
            outdir: outdir,
            banner: `//${version}`
        });
    })
}

build({
    myGaruStandalone: 'myGaruStandalone',
    myGaruStandaloneHB: 'myGaruStandalone.hb',
}, './dist')
