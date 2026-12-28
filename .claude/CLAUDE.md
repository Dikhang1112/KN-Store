# KN-Store

The public store name is "K&N Store"; the "KN" logo is `my-store/public/logo.svg` (also the favicon).

A lightweight, static affiliate gallery: visitors browse product photos, and clicking a photo opens the product on TikTok Shop or Shopee. There is no cart, checkout, login or backend.

The app is in `my-store/` (Vite, React 19, TypeScript, React Compiler). Run npm commands there: `npm run dev`, `npm run lint`, `npm run build` (includes the type check).

## Conventions

- Reply to the user in Vietnamese. UI copy is Vietnamese; code and identifiers are English.
- Products live in `my-store/src/data/products.ts` as a typed array. Components never hardcode products. Each has `id`, `name`, `category` (`'thoi-trang' | 'gia-dung'`), `images` and `links` (`{ tiktok?: string, shopee?: string }`), plus optional `price` and `originalPrice` in VND and `priceNote` (a short condition shown under the price, e.g. "Giá sau voucher"). The discount percentage is calculated, never stored.
- A card shows one button per link: two, one, or none when the product has no link yet.
- The whole card is clickable (the photo link is stretched over it with CSS). It opens the platform being filtered by, otherwise `DEFAULT_PLATFORM` (Shopee), otherwise whichever link exists. With no link it is not clickable.
- `images` is a list and the first one is the cover. With two or more, the card shows left and right arrows and can be swiped (`PhotoCarousel`); neither ever opens the shop link.
- Product photos go in `my-store/public/images/<category>/`, are referenced as `/images/<category>/<file>`, and display at 3:4.
- Visitors filter by platform (buttons, left) and by category (dropdown, right); both filters apply together. The UI label is "TikTok", not "TikTok Shop".
- Outbound links are real `<a href>` with `target="_blank" rel="sponsored noopener"`, not `onClick` redirects.
- Use affiliate URLs exactly as the user gave them. Never shorten, clean or strip parameters: that can lose the commission. Never invent a URL.
- Show a short affiliate disclosure on the page.

## Keep it light

- Plain CSS, mobile first. Ask before adding a runtime dependency (router, UI kit, state library).
- Images need `width`, `height` and `alt`, plus `loading="lazy"` below the fold. Prefer WebP, about 800px wide.
- React Compiler is on, so do not add `useMemo`, `useCallback` or `memo` by default.

Before calling work done, run lint and build.
