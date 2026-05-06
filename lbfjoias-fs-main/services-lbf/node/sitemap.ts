const STORE_ID = 'lbfsemijoias'
const SITE_URL = 'https://www.lbfjoias.com.br'
const API_BASE = `https://${STORE_ID}.vtexcommercestable.com.br`
const IS_ENDPOINT = `${API_BASE}/api/io/_v/api/intelligent-search/product_search`
const CATEGORY_TREE_ENDPOINT = `${API_BASE}/api/catalog_system/pub/category/tree/3`

const PRODUCTS_PER_PAGE = 50
const MAX_PRODUCTS = 50_000
const PARALLEL_REQUESTS = 5

const STATIC_ROUTES: SitemapEntry[] = [
  { loc: '/', changefreq: 'daily', priority: 1.0 },
  { loc: '/sobre', changefreq: 'monthly', priority: 0.5 },
  { loc: '/contato', changefreq: 'monthly', priority: 0.5 },
  { loc: '/politica-de-privacidade', changefreq: 'yearly', priority: 0.3 },
  { loc: '/politica-de-troca', changefreq: 'yearly', priority: 0.3 },
]

interface SitemapEntry {
  loc: string
  lastmod?: string
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  priority?: number
}

interface ISProduct {
  linkText: string
  productId: string
}

interface ISSearchResponse {
  products: ISProduct[]
  recordsFiltered: number
}

interface VTEXCategory {
  id: number
  name: string
  url: string
  hasChildren: boolean
  children: VTEXCategory[]
}

function today(): string {
  return new Date().toISOString().split('T')[0]
}

function slugFromUrl(fullUrl: string): string {
  try {
    return new URL(fullUrl).pathname.replace(/\/$/, '') || '/'
  } catch {
    return fullUrl.startsWith('/') ? fullUrl : `/${fullUrl}`
  }
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

async function fetchProductPage(from: number): Promise<ISProduct[]> {
  try {
    const url = `${IS_ENDPOINT}?from=${from}&to=${from + PRODUCTS_PER_PAGE - 1}&query=`
    const response = await fetch(url, { headers: { Accept: 'application/json' } })

    if (!response.ok) return []

    const data: ISSearchResponse = await response.json()

    return data.products ?? []
  } catch {
    return []
  }
}

async function fetchAllProducts(): Promise<SitemapEntry[]> {
  const firstUrl = `${IS_ENDPOINT}?from=0&to=${PRODUCTS_PER_PAGE - 1}&query=`
  const firstResponse = await fetch(firstUrl, { headers: { Accept: 'application/json' } })

  if (!firstResponse.ok) return []

  const firstData: ISSearchResponse = await firstResponse.json()
  const total = Math.min(firstData.recordsFiltered ?? 0, MAX_PRODUCTS)
  const allProducts: ISProduct[] = [...(firstData.products ?? [])]
  const totalPages = Math.ceil(total / PRODUCTS_PER_PAGE)

  for (let batchStart = 1; batchStart < totalPages; batchStart += PARALLEL_REQUESTS) {
    const batchIndices = Array.from(
      { length: Math.min(PARALLEL_REQUESTS, totalPages - batchStart) },
      (_, i) => batchStart + i
    )

    const batchResults = await Promise.all(
      batchIndices.map(pageIndex => fetchProductPage(pageIndex * PRODUCTS_PER_PAGE))
    )

    for (const products of batchResults) {
      allProducts.push(...products)
    }
  }

  const todayDate = today()

  return allProducts
    .filter(p => p.linkText)
    .map(p => ({
      loc: `/${p.linkText}/p`,
      lastmod: todayDate,
      changefreq: 'weekly' as const,
      priority: 0.8,
    }))
}

function flattenCategories(categories: VTEXCategory[]): SitemapEntry[] {
  const entries: SitemapEntry[] = []

  for (const category of categories) {
    entries.push({
      loc: slugFromUrl(category.url),
      lastmod: today(),
      changefreq: 'weekly',
      priority: 0.7,
    })

    if (category.hasChildren && category.children?.length > 0) {
      entries.push(...flattenCategories(category.children))
    }
  }

  return entries
}

async function fetchCategories(): Promise<SitemapEntry[]> {
  try {
    const response = await fetch(CATEGORY_TREE_ENDPOINT, { headers: { Accept: 'application/json' } })

    if (!response.ok) return []

    const categories: VTEXCategory[] = await response.json()

    return flattenCategories(categories)
  } catch {
    return []
  }
}

function buildSitemapXml(entries: SitemapEntry[]): string {
  const urlEntries = entries
    .map(entry => {
      const fullUrl = entry.loc.startsWith('http') ? entry.loc : `${SITE_URL}${entry.loc}`
      const parts = [`    <loc>${escapeXml(fullUrl)}</loc>`]

      if (entry.lastmod) parts.push(`    <lastmod>${entry.lastmod}</lastmod>`)
      if (entry.changefreq) parts.push(`    <changefreq>${entry.changefreq}</changefreq>`)
      if (entry.priority !== undefined) parts.push(`    <priority>${entry.priority.toFixed(1)}</priority>`)

      return `  <url>\n${parts.join('\n')}\n  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`
}

export async function sitemapHandler(ctx: Context) {
  try {
    const [productEntries, categoryEntries] = await Promise.all([
      fetchAllProducts(),
      fetchCategories(),
    ])

    const todayDate = today()
    const staticEntries: SitemapEntry[] = STATIC_ROUTES.map(route => ({ ...route, lastmod: todayDate } as SitemapEntry))

    const allEntries = [...staticEntries, ...categoryEntries, ...productEntries]
    const seen = new Set<string>()
    const uniqueEntries = allEntries.filter(entry => {
      const normalized = entry.loc.replace(/\/+$/, '') || '/'

      if (seen.has(normalized)) return false
      seen.add(normalized)

      return true
    })

    ctx.set('Content-Type', 'application/xml; charset=utf-8')
    ctx.set('Cache-Control', 'public, max-age=21600') // 6h CDN cache
    ctx.status = 200
    ctx.body = buildSitemapXml(uniqueEntries)
  } catch (error) {
    ctx.status = 500
    ctx.body = 'Error generating sitemap'
  }
}
