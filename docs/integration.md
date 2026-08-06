# MyGaru Identity SDK - Integration Guide

## Installation

Add the script to your page. It exposes `window.mygaru`.

```html
<script src="https://cdn.mgaru.dev/static/myGaruStandalone.js" async></script>
```

For Prebid integration use the HB variant:

```html
<script src="https://cdn.mgaru.dev/static/myGaruStandalone.hb.js" async></script>
```

## Initialization

Use the command queue to ensure the SDK is loaded before calling methods:

```js
var mygaru = window.mygaru || {};
mygaru.cmd = mygaru.cmd || [];

mygaru.cmd.push(function () {
    var app = mygaru.init('YOUR_PARTNER_ID');
});
```

`init()` returns a singleton — subsequent calls return the same instance.

## Methods

### `ident(opts?)` - Get OTP token

Returns a `Promise<string>` resolving to the OTP token.

```js
mygaru.cmd.push(function () {
    var app = mygaru.init('YOUR_PARTNER_ID');

    app.ident().then(function (otp) {
        console.log('OTP token:', otp);
    });
});
```

### `identV2(opts?)` - Get OTP token + carrier

Returns a `Promise<{otp: string, carrier: string}>` with both the OTP token and carrier info.

```js
mygaru.cmd.push(function () {
    var app = mygaru.init('YOUR_PARTNER_ID');

    app.identV2().then(function (result) {
        console.log('OTP:', result.otp);
        console.log('Carrier:', result.carrier);
    });
});
```

Both methods share a single network request — calling both does not make two fetches.

### `emitSecureSignals()` - Register with Google Ad Manager

Registers the OTP as a Google Secure Signal provider. Must be called after `ident()` or `identV2()`.

```js
mygaru.cmd.push(function () {
    var app = mygaru.init('YOUR_PARTNER_ID');

    app.ident().then(function () {
        app.emitSecureSignals();
    });
});
```

Or pass it as an option:

```js
app.identV2({ emitSecureSignals: true }).then(function (result) {
    console.log('Registered with Google, carrier:', result.carrier);
});
```

## Options

Both `ident()` and `identV2()` accept the same options object:

| Option | Type | Default | Description |
|---|---|---|---|
| `timeout` | `number` | `0` (disabled) | Max wait time in ms. Falls back to cached value on timeout. |
| `cacheTTL` | `number` | `604800000` (7 days) | How long cached values remain valid, in ms. |
| `emitSecureSignals` | `boolean` | `false` | Register OTP as a Google Secure Signal. |

### With timeout and cache TTL

```js
var WEEK = 7 * 24 * 60 * 60 * 1000;

app.identV2({ timeout: 1000, cacheTTL: WEEK }).then(function (result) {
    console.log('OTP:', result.otp, 'Carrier:', result.carrier);
}).catch(function (err) {
    console.error('No identity available:', err.message);
});
```

When `timeout` is set, the SDK races the network request against the timer. If the network is slow, it returns a cached value from `localStorage` (if available and within TTL). If no cached value exists, the promise rejects.

## Caching

The SDK caches identity data in `localStorage` under the key `myg_otp`. The cached entry stores both `otp` and `carrier` with a timestamp. On subsequent page loads, if the network is slow or unavailable, the cached values are used as a fallback (subject to `cacheTTL`).

## Prebid Integration

The HB variant (`myGaruStandalone.hb.js`) automatically injects the OTP into all detected Prebid.js instances as an External ID (EID) under `mygaru.com`.

```js
mygaru.cmd.push(function () {
    var app = mygaru.init('YOUR_PARTNER_ID');

    // identV2 also injects into Prebid automatically
    app.identV2().then(function (result) {
        console.log('Prebid EID set, carrier:', result.carrier);
    });
});
```

New Prebid instances added after initialization are detected and injected automatically.

## Full Example

```html
<script src="https://cdn.mgaru.dev/static/myGaruStandalone.js" async></script>
<script>
    var mygaru = window.mygaru || {};
    mygaru.cmd = mygaru.cmd || [];

    mygaru.cmd.push(function () {
        var app = mygaru.init('YOUR_PARTNER_ID');

        app.identV2({
            timeout: 1000,
            cacheTTL: 7 * 24 * 60 * 60 * 1000,
            emitSecureSignals: true
        }).then(function (result) {
            console.log('OTP:', result.otp);
            console.log('Carrier:', result.carrier);
        }).catch(function (err) {
            console.error('Identity unavailable:', err.message);
        });
    });
</script>
```
