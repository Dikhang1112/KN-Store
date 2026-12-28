---
name: add-product
description: Add, update or remove a product in the KN-Store gallery. Use when the user supplies a product photo or a Shopee or TikTok Shop affiliate link to put on the site.
---

1. Collect the photo, product name and affiliate URLs. A product may have a TikTok Shop link, a Shopee link, both, or none yet. Ask if the photo or name is missing; never invent a URL.
2. Pick the `links` key from each URL's hostname: `shopee.*` or `shope.ee` is `shopee`; `tiktok.com` or a subdomain is `tiktok`. For any other hostname, ask.
3. Put the photo in `my-store/public/images/<category>/` (`thoi-trang` or `gia-dung`; ask if unclear) with a kebab-case ASCII name (`ao-thun-trang.webp`). A product can have several photos: number them and list them in `images`, cover first. Keep only the web version there: if the photo is over 300 KB, make a compressed copy (about 900x1200, cropped to 3:4 around the garment) and move the original to `anh-goc/` at the repo root. Never delete the user's original.
4. Edit `my-store/src/data/products.ts`, following the existing entries. Give it a unique `id`, set `category`, copy URLs verbatim including every parameter, and leave out a platform that has no link. Set `price` and `originalPrice` only when the user gives them.
5. Run `npm run build` in `my-store/`, then report the product name and its links.
