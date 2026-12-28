import { CATEGORIES, PLATFORMS, type Category, type Platform } from './data/products'

export interface Filters {
  platform: Platform | 'all'
  category: Category | 'all'
}

const PLATFORM_PARAM = 'san'
const CATEGORY_PARAM = 'loai'

/** Reads the filters from the page URL. Missing or unknown values mean 'all'. */
export function readFilters(): Filters {
  const params = new URLSearchParams(window.location.search)
  return {
    platform: PLATFORMS.find((value) => value === params.get(PLATFORM_PARAM)) ?? 'all',
    category: CATEGORIES.find((value) => value === params.get(CATEGORY_PARAM)) ?? 'all',
  }
}

/** Saves the filters in the page URL, keeping other parameters and adding no Back step. */
export function writeFilters({ platform, category }: Filters) {
  const url = new URL(window.location.href)
  const save = (param: string, value: string) => {
    if (value === 'all') url.searchParams.delete(param)
    else url.searchParams.set(param, value)
  }
  save(PLATFORM_PARAM, platform)
  save(CATEGORY_PARAM, category)
  window.history.replaceState(window.history.state, '', url)
}
