yarn release
yarn build
scp dist/myGaruStandalone.js root@node1-cdn.verta.host:/var/www/cdn/static
bash ./build/clean_cache.sh
