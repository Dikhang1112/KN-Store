export type Platform = 'tiktok' | 'shopee'

export type Category = 'thoi-trang' | 'gia-dung'

export interface Product {
  id: string
  name: string
  category: Category
  /**
   * Paths under public/, in the category's folder,
   * e.g. /images/thoi-trang/ao-thun-trang.webp. Best at 3:4.
   * The first one is the cover; two or more show arrows on the card.
   */
  images: [string, ...string[]]
  /** Current price in VND. Leave out to show no price. */
  price?: number
  /** Price before the discount, in VND. The percentage is calculated from it. */
  originalPrice?: number
  /** Short condition shown under the price, e.g. 'Giá sau voucher'. */
  priceNote?: string
  /** Affiliate URLs, copied verbatim. Leave a platform out to hide its button. */
  links: Partial<Record<Platform, string>>
}

export const PLATFORM_LABELS: Record<Platform, string> = {
  tiktok: 'TikTok',
  shopee: 'Shopee',
}

export const CATEGORY_LABELS: Record<Category, string> = {
  'thoi-trang': 'Thời trang',
  'gia-dung': 'Gia dụng',
}

/** Display order of the category filter. */
export const CATEGORIES: Category[] = ['thoi-trang', 'gia-dung']

/** Display order of filters and buttons. */
export const PLATFORMS: Platform[] = ['tiktok', 'shopee']

/** Where clicking a card leads when the product has more than one link. */
export const DEFAULT_PLATFORM: Platform = 'shopee'

export const products: Product[] = [
  {
    id: 'ao-so-mi-nam',
    name: 'Áo Sơ Mi Nam Kẻ Sọc Cổ Bẻ Tay Dài',
    category: 'thoi-trang',
    images: ['/images/thoi-trang/ao-so-mi-nam-xanh.jpg'],
    price: 199_999,
    originalPrice: 350_000,
    links: { shopee: 'https://s.shopee.vn/A00PXZwzEj' },
  },
  {
    id: 'dam-lua-duoi-ca',
    name: 'Đầm Lụa Hai Dây Đuôi Cá Dáng Dài Đi Chơi Dạo Phố',
    category: 'thoi-trang',
    images: ['/images/thoi-trang/dam-lua-duoi-ca.jpg'],
    price: 269_000,
    originalPrice: 400_000,
    links: { shopee: 'https://s.shopee.vn/115aqgQ4LE' },
  },
  {
    id: 'ao-so-mi-silas-den',
    name: 'Áo Sơ Mi SILAS Trơn Ver2 Cotton Chéo Nam Giấu Cúc',
    category: 'thoi-trang',
    images: ['/images/thoi-trang/ao-so-mi-silas-den-1.jpg', '/images/thoi-trang/ao-so-mi-silas-den-2.jpg'],
    price: 199_620,
    priceNote: 'Giá sau voucher',
    links: { shopee: 'https://s.shopee.vn/AAJpoBmOMh' },
  },
  {
    id: 'dam-voan-tim-lavender',
    name: 'Đầm voan nhiều tầng tím pastel LAVENDER',
    category: 'thoi-trang',
    images: ['/images/thoi-trang/dam-voan-tim-lavender-1.jpg', '/images/thoi-trang/dam-voan-tim-lavender-2.jpg'],
    price: 1_106_000,
    priceNote: 'Giá chưa voucher',
    links: { shopee: 'https://s.shopee.vn/A00Qa0loYM' },
  },
  {
    id: 'dam-body-ren-hoa',
    name: 'Đầm Body Ren Hoa Nữ Cổ Vuông Nhún Thân Tay Ngắn Form Ôm',
    category: 'thoi-trang',
    images: ['/images/thoi-trang/dam-body-ren-hoa-1.jpg', '/images/thoi-trang/dam-body-ren-hoa-2.jpg'],
    price: 264_000,
    originalPrice: 396_000,
    links: { shopee: 'https://s.shopee.vn/BWUs1XKPL' },
  },
  {
    id: 'ao-dai-lien-hoa',
    name: 'Áo Dài LIÊN HOA form 4 tà suông hoạ tiết hoa sen',
    category: 'thoi-trang',
    images: ['/images/thoi-trang/ao-dai-lien-hoa-1.jpg', '/images/thoi-trang/ao-dai-lien-hoa-2.jpg'],
    price: 910_000,
    originalPrice: 1_300_000,
    links: { shopee: 'https://s.shopee.vn/1BP23zHplO' },
  },
  {
    id: 'vay-ren-phoi-xleo',
    name: 'Váy Ren Phối Xleo Hàn Cao Cấp - Kiêu Sa',
    category: 'thoi-trang',
    images: ['/images/thoi-trang/vay-ren-phoi-xleo.jpg'],
    price: 638_780,
    originalPrice: 980_000,
    links: {
      tiktok:
        'https://www.tiktok.com/view/product/1734140762168592372?_d=f2ghh9jj8l3lgd&_svg=1&chain_key=%7B%22t%22%3A1%2C%22k%22%3A%22000000000000000007724262431787337480%22%2C%22sc%22%3A%22copy%22%7D&crm_scenario=cGRwX2NyZWF0b3JfNjY2ODk4MDM3NjE4ODc2NDE2Mg%3D%3D&crm_type=share&encode_params=MIIBUwQMAfOl9DQfGn5LfNqqBIIBL2PpoDhUhCe2d1LhKN-uCh-55vRnYGfggrlkZRS2xYZLZ23_hzrvqp-55pkn0Y9sCfMp1swgXRmKKiicMa35x5Iky3unVqp9sEom6rj-xx9iDQXiLO-tfR4d2bNFnodokS32H4p_ivh_2eGHNGAiCtmrCAk7Le_8n8nj-IjDa0j0fdRLQxS56KQCzhHqyl1OI-KQ6WpLwQ14BmbJdIOwtZg2hUKuiVbWMDi3IVWxmO1RlKwRb3I9gwfnPbz4NbncwwZKY7qgGI0f6YBtzAFIh9rcgdgUvi-3bcVhUlQR7dgw1UCfsebWmNaWvN4cOm6TnFtHxnUacUOAXxk40CPrqBrI2D6STNfckVCzMS6_fE1PVZ790zHWhi0KchOqxkseMQgZAoQ8_SWtCZxU7AlGxAQQ4FBTTjaPgi8XSgFwG0Dn8A%3D%3D&og_info=%7B%22title%22%3A%22%5BMI%E1%BB%84N+SHIP%5D+BST+MDU5900+V%C3%A1y+Ren+Ph%E1%BB%91i+Xleo+H%C3%A0n+Cao+C%E1%BA%A5p+%E2%80%93+Ki%C3%AAu+Sa+Tr%E1%BA%A7m+L%E1%BA%AFng+V%E1%BB%9Bi+X%E1%BA%BB+T%C3%A0+Tinh+T%E1%BA%BF+D%C3%A0nh+Cho+N%E1%BB%AF%22%2C%22image%22%3A%22https%3A%2F%2Fp16-oec-sg.ibyteimg.com%2Ftos-alisg-i-aphluv4xwc-sg%2F882b788bed734427a7a91b96b9b88e17~tplv-aphluv4xwc-resize-jpeg%3A800%3A800.jpeg%3Fdr%3D15584%26t%3D555f072d%26ps%3D933b5bde%26shp%3D2408c917%26shcp%3D32ce9e9e%26idc%3Dmy%26from%3D604555543%22%7D&scene=pdp&share_app_id=1180&share_region=VN&timestamp=1798445005&trackParams=%7B%22enter_from_info%22%3A%22product_share_outside%22%2C%22source_page_type%22%3A%22product_share%22%2C%22enable_shop_tab_popup%22%3A1%7D&use_land_page=1&utm_campaign=client_share&utm_source=copy',
    },
  },
]
