# mygaruid

Browser-side identity SDK for the MyGaru ad-tech platform. Fetches a user token from the ident service, registers it as a Google Secure Signal, and injects it into Prebid.js instances.

## Setup

```bash
bun install
```

## Development

```bash
bun run watch        # dev build with sourcemaps + file watcher
bun run dev-server   # static server on :3000
```

## Build

```bash
bun run build        # production build → dist/myGaruStandalone.js + dist/myGaruStandalone.hb.js
```

Version banner is read automatically from `package.json`.

## Release & Deploy

```bash
bun run release      # release-it version bump → build (via after:bump hook)
bun run deploy       # release → scp to CDN → Cloudflare cache purge
```

## Integration

```html
<script>window.mygaru = window.mygaru || {cmd:[]};</script>
<script src="myGaruStandalone.js"></script>
<script>
  mygaru.cmd.push(function() {
    var app = mygaru.init('partner-uuid');
    app.ident({ timeout: 1000, cacheTTL: 7 * 24 * 60 * 60 * 1000 }).then(function(id) {
      console.log('MyGaru ID:', id);
    });
  });
</script>
```

### ident() options

| Option | Default              | Description |
|---|----------------------|---|
| `timeout` | `0`                  | ms to wait before falling back to cached ID |
| `cacheTTL` | `604800000` (7 days) | localStorage cache validity in ms |
| `emitSecureSignals` | `false`              | Register token as a Google Secure Signal |

`timeout: 0` (default) disables the race and waits for the fetch directly. Set a positive value (e.g.  `1000`) to enable the timeout + cache fallback.

When timeout is enabled, `ident()` rejects if no ID can be resolved (fetch slow/failed and no valid cache). Callers should handle the rejection.
