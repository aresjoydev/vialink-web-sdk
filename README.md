# ViaLink Web SDK

[![ViaLink — Deep links for 6 platforms. Start free.](docs/banner-en.png)](https://vialink.app)

**English** | [한국어](README.ko.md)

Web SDK for the ViaLink deep link infrastructure service.

Connects a click on the web all the way through to app install and launch. Link creation,
deep link parameter extraction, the smart app banner, and event tracking run in the
browser, and the mobile SDK picks up the first launch after install under the same
campaign.

Unlike most deep link and attribution tools, which require a sales call and an annual
contract, **ViaLink is free to start.** No credit card — all six platform SDKs are
available the moment you sign up.

**→ [vialink.app](https://vialink.app)**

## Requirements

- Chrome 80+, Safari 14+, Firefox 78+

## Installation

```bash
npm install vialink-web-sdk
```

## Usage

```typescript
import { ViaLinkWebSDK } from 'vialink-web-sdk';

// Initialize
const sdk = ViaLinkWebSDK.init({ apiKey: 'YOUR_API_KEY' });

// Extract deep link data
const data = sdk.getDeepLinkData();
if (data) {
  console.log('path:', data.path);
  console.log('params:', data.params);
}

// Event tracking
sdk.track('purchase', { product_id: '12345', revenue: 29900 });

// Create a link
const shortUrl = await sdk.createLink('/product/12345', { promo_code: 'FRIEND_SHARE' }, 'referral');

// Smart app banner
sdk.showBanner({
  title: 'Open in app',
  buttonText: 'Open',
  iosStoreUrl: 'https://apps.apple.com/app/id123456',
  androidStoreUrl: 'https://play.google.com/store/apps/...',
});
```

### Links with an appended value

Pass a URL that carries an extra path value (`https://vialink.app/{slug}/{code}/USER_001`) or a query
string (`?ref=email`) straight to `resolveLink()`. The value and the query come back in `params` as
`_dynamic` and `_query` — the same keys a deferred match returns.

```typescript
const link = await sdk.resolveLink('https://vialink.app/your-slug/aB3xK/USER_001?ref=email');
if (link) {
  const value = link.params['_dynamic']; // 'USER_001' (undefined when the link has no value)
  // _query is an object. params is typed Record<string, string>, so cast to read it.
  const query = link.params['_query'] as unknown as Record<string, string> | undefined; // { ref: 'email' }
}
```

- The value can be up to two path segments, 200 characters in total. Two segments (`…/{code}/A/B`) arrive as
  `'A/B'` in `_dynamic` and as `['A', 'B']` in `link.dynamicValues`. The system keys `fp`, `chooser`, and `vl_ct`
  are left out of `_query`.
- Custom-scheme URLs generated for in-app browsers (`myapp://{slug}/{code}/USER_001?…&fp=…`) resolve the
  same way.
- `parseDeepLinkFromURL()` / `getDeepLinkData()` fill the same keys for URLs on a ViaLink host
  (`vialink.app`). On any other host they keep returning the last path segment as `shortCode`.

## Documentation

- [SDK Guide](https://docs.vialink.app/#sdk-web-install)
