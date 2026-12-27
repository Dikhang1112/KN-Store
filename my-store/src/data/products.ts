export type Platform = 'tiktok' | 'shopee'

export interface Product {
  id: string
  name: string
  /**
   * Paths under public/, e.g. /images/ao-thun-trang.webp. Best at 3:4.
   * The first one is the cover; two or more show arrows on the card.
   */
  images: [string, ...string[]]
  /** Current price in VND. Leave out to show no price. */
  price?: number
  /** Price before the discount, in VND. The percentage is calculated from it. */
  originalPrice?: number
  /** Affiliate URLs, copied verbatim. Leave a platform out to hide its button. */
  links: Partial<Record<Platform, string>>
}

export const PLATFORM_LABELS: Record<Platform, string> = {
  tiktok: 'TikTok Shop',
  shopee: 'Shopee',
}

/** Display order of filters and buttons. */
export const PLATFORMS: Platform[] = ['tiktok', 'shopee']

/** Where clicking a card leads when the product has more than one link. */
export const DEFAULT_PLATFORM: Platform = 'shopee'

export const products: Product[] = [
  {
    id: 'ao-so-mi-nam',
    name: 'Áo Sơ Mi Nam Kẻ Sọc Cổ Bẻ Tay Dài',
    images: ['/images/ao-so-mi-nam-xanh.jpg'],
    price: 199_999,
    originalPrice: 350_000,
    links: { shopee: 'https://s.shopee.vn/A00PXZwzEj' },
  },
  {
    id: 'dam-lua-duoi-ca',
    name: 'Đầm Lụa Hai Dây Đuôi Cá Dáng Dài Đi Chơi Dạo Phố',
    images: ['/images/dam-lua-duoi-ca.jpg'],
    price: 269_000,
    originalPrice: 400_000,
    links: { shopee: 'https://s.shopee.vn/115aqgQ4LE' },
  },
  {
    id: 'ao-so-mi-silas-den',
    name: 'Áo Sơ Mi SILAS Trơn Ver2 Cotton Chéo Nam Giấu Cúc',
    images: ['/images/ao-so-mi-silas-den-1.jpg', '/images/ao-so-mi-silas-den-2.jpg'],
    links: { shopee: 'https://s.shopee.vn/AAJpoBmOMh' },
  },
]
