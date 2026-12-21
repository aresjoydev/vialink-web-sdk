# ViaLink Web SDK

[![ViaLink — 6개 플랫폼 딥링크를 무료로 시작하세요](docs/banner-ko.png)](https://vialink.app)

[English](README.md) | **한국어**

ViaLink 딥링크 인프라 서비스를 위한 Web SDK입니다.

웹에서 발생한 클릭을 앱 설치와 실행까지 끊김 없이 이어 붙입니다. 링크 생성, 딥링크
파라미터 추출, 스마트 앱 배너, 이벤트 추적을 브라우저에서 처리하고, 설치 후 첫 실행은
모바일 SDK가 이어받아 동일한 캠페인으로 어트리뷰션됩니다.

많은 딥링크 · 어트리뷰션 도구가 영업 문의와 연간 계약을 요구하는 것과 달리
**ViaLink는 무료로 시작합니다.** 카드 등록 없이, 가입 즉시 6개 플랫폼 SDK를 모두 쓸 수 있습니다.

**→ [vialink.app](https://vialink.app)**

## 요구사항

- Chrome 80+, Safari 14+, Firefox 78+

## 설치

```bash
npm install vialink-web-sdk
```

## 사용법

```typescript
import { ViaLinkWebSDK } from 'vialink-web-sdk';

// 초기화
const sdk = ViaLinkWebSDK.init({ apiKey: 'YOUR_API_KEY' });

// 딥링크 데이터 추출
const data = sdk.getDeepLinkData();
if (data) {
  console.log('경로:', data.path);
  console.log('파라미터:', data.params);
}

// 이벤트 추적
sdk.track('purchase', { product_id: '12345', revenue: 29900 });

// 링크 생성
const shortUrl = await sdk.createLink('/product/12345', { promo_code: 'FRIEND_SHARE' }, 'referral');

// 스마트 앱 배너
sdk.showBanner({
  title: '앱에서 보기',
  buttonText: '열기',
  iosStoreUrl: 'https://apps.apple.com/app/id123456',
  androidStoreUrl: 'https://play.google.com/store/apps/...',
});
```

### 값이 붙은 링크

링크 뒤에 값을 최대 두 칸 붙이거나(`https://vialink.app/{slug}/{code}/USER_001`) 쿼리스트링(`?ref=email`)을
붙인 URL 을 `resolveLink()` 에 그대로 넘기면, 값과 쿼리가 `params` 의 `_dynamic` / `_query` 로 함께 옵니다.
디퍼드 매칭 결과와 같은 키입니다.

```typescript
const link = await sdk.resolveLink('https://vialink.app/your-slug/aB3xK/USER_001?ref=email');
if (link) {
  const value = link.params['_dynamic']; // 'USER_001' (값이 없으면 undefined)
  // _query 는 객체입니다. params 타입이 Record<string, string> 이라 캐스팅해서 읽습니다.
  const query = link.params['_query'] as unknown as Record<string, string> | undefined; // { ref: 'email' }
}
```

- 값은 최대 두 칸, 합쳐서 200자까지 전달됩니다. 두 칸(`…/{code}/A/B`)이면 `_dynamic` 은 `'A/B'`,
  `link.dynamicValues` 는 `['A', 'B']` 입니다. 시스템 키 `fp` · `chooser` · `vl_ct` 는 `_query` 에서 빠집니다.
- 인앱 브라우저용 커스텀 스킴 URL(`myapp://{slug}/{code}/USER_001?…&fp=…`)도 같은 방식으로 조회됩니다.
- `parseDeepLinkFromURL()` / `getDeepLinkData()` 는 ViaLink 호스트(`vialink.app`)의 URL 일 때 같은 키를 채웁니다.
  그 밖의 호스트에서는 이전과 같이 경로의 마지막 구간을 `shortCode` 로 돌려줍니다.

## 문서

- [SDK 가이드](https://docs.vialink.app/#sdk-web-install)
