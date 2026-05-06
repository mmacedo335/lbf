/**
 * Script para gerar o sitemap.xml do projeto FastStore v3
 *
 * Busca produtos e categorias via VTEX Intelligent Search GraphQL API
 * e gera o arquivo sitemap.xml na pasta ./public.
 *
 * Uso:
 *   npx ts-node scripts/generate-sitemap.ts
 *   ou
 *   node scripts/generate-sitemap.js  (após compilação)
 */

import * as fs from "fs";
import * as path from "path";

// ─── Configuração ────────────────────────────────────────────────────────────

const STORE_ID = "lbfsemijoias";
const SITE_URL = "https://www.lbfjoias.com.br";
const API_BASE = `https://${STORE_ID}.vtexcommercestable.com.br`;

/**
 * Endpoint da Intelligent Search GraphQL.
 * Aceita queries do tipo productSearch e facets.
 */
const GRAPHQL_ENDPOINT = `${API_BASE}/api/io/_v/api/intelligent-search/product_search`;
const CATEGORY_TREE_ENDPOINT = `${API_BASE}/api/catalog_system/pub/category/tree/3`;

/** Rotas estáticas que devem sempre aparecer no sitemap */
const STATIC_ROUTES: SitemapEntry[] = [
  { loc: "/", changefreq: "daily", priority: 1.0 },
  { loc: "/sobre", changefreq: "monthly", priority: 0.5 },
  { loc: "/contato", changefreq: "monthly", priority: 0.5 },
  { loc: "/politica-de-privacidade", changefreq: "yearly", priority: 0.3 },
  { loc: "/politica-de-troca", changefreq: "yearly", priority: 0.3 },
];

/** Quantos produtos buscar por página (máximo 50 na IS) */
const PRODUCTS_PER_PAGE = 50;

/** Limite máximo de produtos a indexar (proteção contra loops infinitos) */
const MAX_PRODUCTS = 50_000;

// ─── Tipos ───────────────────────────────────────────────────────────────────

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq?:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority?: number;
}

interface ISItem {
  itemId: string;
}

interface ISProduct {
  linkText: string;
  productId: string;
  items: ISItem[];
}

interface ISSearchResponse {
  products: ISProduct[];
  recordsFiltered: number;
}

interface VTEXCategory {
  id: number;
  name: string;
  url: string;
  hasChildren: boolean;
  children: VTEXCategory[];
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function today(): string {
  return new Date().toISOString().split("T")[0];
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function slugFromUrl(fullUrl: string): string {
  try {
    const url = new URL(fullUrl);
    return url.pathname.replace(/\/$/, "") || "/";
  } catch {
    // Se não for URL completa, retorna como slug
    return fullUrl.startsWith("/") ? fullUrl : `/${fullUrl}`;
  }
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// ─── Buscar Produtos via Intelligent Search REST API ─────────────────────────

async function fetchAllProducts(): Promise<SitemapEntry[]> {
  const entries: SitemapEntry[] = [];
  let from = 0;
  let totalFetched = 0;

  console.log("📦 Buscando produtos via Intelligent Search...");

  while (totalFetched < MAX_PRODUCTS) {
    const url = `${GRAPHQL_ENDPOINT}?from=${from}&to=${from + PRODUCTS_PER_PAGE - 1}&query=`;

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        console.error(
          `   ❌ Erro ao buscar produtos (status ${response.status}): ${response.statusText}`
        );
        break;
      }

      const data: ISSearchResponse = await response.json();
      const products = data.products ?? [];

      if (products.length === 0) {
        console.log(`   ✅ Nenhum produto adicional encontrado. Total: ${totalFetched}`);
        break;
      }

      for (const product of products) {
        if (product.linkText && product.items?.length > 0) {
          for (const item of product.items) {
            entries.push({
              loc: `/${product.linkText}-${item.itemId}/p`,
              lastmod: today(),
              changefreq: "weekly",
              priority: 0.8,
            });
          }
        }
      }

      totalFetched += products.length;
      from += PRODUCTS_PER_PAGE;

      console.log(
        `   📄 Página ${Math.ceil(from / PRODUCTS_PER_PAGE)}: +${products.length} produtos (total: ${totalFetched}/${data.recordsFiltered})`
      );

      // Respeitar rate limit da API
      await sleep(200);

      // Se já buscou todos os produtos disponíveis
      if (totalFetched >= data.recordsFiltered) {
        console.log(`   ✅ Todos os ${totalFetched} produtos buscados.`);
        break;
      }
    } catch (error) {
      console.error("   ❌ Erro na requisição de produtos:", error);
      break;
    }
  }

  return entries;
}

// ─── Buscar Categorias via Catalog API ───────────────────────────────────────

function flattenCategories(categories: VTEXCategory[]): SitemapEntry[] {
  const entries: SitemapEntry[] = [];

  for (const category of categories) {
    const slug = slugFromUrl(category.url);

    entries.push({
      loc: slug,
      lastmod: today(),
      changefreq: "weekly",
      priority: 0.7,
    });

    if (category.hasChildren && category.children?.length > 0) {
      entries.push(...flattenCategories(category.children));
    }
  }

  return entries;
}

async function fetchCategories(): Promise<SitemapEntry[]> {
  console.log("📂 Buscando categorias via Catalog API...");

  try {
    const response = await fetch(CATEGORY_TREE_ENDPOINT, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      console.error(
        `   ❌ Erro ao buscar categorias (status ${response.status}): ${response.statusText}`
      );
      return [];
    }

    const categories: VTEXCategory[] = await response.json();
    const entries = flattenCategories(categories);

    console.log(`   ✅ ${entries.length} categorias encontradas.`);
    return entries;
  } catch (error) {
    console.error("   ❌ Erro na requisição de categorias:", error);
    return [];
  }
}

// ─── Gerar XML ───────────────────────────────────────────────────────────────

function buildSitemapXml(entries: SitemapEntry[]): string {
  const urlEntries = entries
    .map((entry) => {
      const fullUrl = entry.loc.startsWith("http")
        ? entry.loc
        : `${SITE_URL}${entry.loc}`;

      const parts = [`    <loc>${escapeXml(fullUrl)}</loc>`];

      if (entry.lastmod) {
        parts.push(`    <lastmod>${entry.lastmod}</lastmod>`);
      }
      if (entry.changefreq) {
        parts.push(`    <changefreq>${entry.changefreq}</changefreq>`);
      }
      if (entry.priority !== undefined) {
        parts.push(`    <priority>${entry.priority.toFixed(1)}</priority>`);
      }

      return `  <url>\n${parts.join("\n")}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  console.log("🚀 Iniciando geração do sitemap.xml...\n");

  const startTime = Date.now();

  // Buscar dados em paralelo
  const [productEntries, categoryEntries] = await Promise.all([
    fetchAllProducts(),
    fetchCategories(),
  ]);

  // Montar rotas estáticas com lastmod de hoje
  const staticEntries: SitemapEntry[] = STATIC_ROUTES.map((route) => ({
    ...route,
    lastmod: today(),
  }));

  // Combinar todas as entradas e remover duplicatas por URL
  const allEntries = [...staticEntries, ...categoryEntries, ...productEntries];
  const seen = new Set<string>();
  const uniqueEntries = allEntries.filter((entry) => {
    const normalized = entry.loc.replace(/\/+$/, "") || "/";
    if (seen.has(normalized)) return false;
    seen.add(normalized);
    return true;
  });

  // Gerar XML
  const xml = buildSitemapXml(uniqueEntries);

  // Salvar arquivo
  const outputPath = path.resolve(__dirname, "..", "public", "sitemap.xml");
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, xml, "utf-8");

  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);

  console.log(`\n✅ sitemap.xml gerado com sucesso!`);
  console.log(`   📍 Caminho: ${outputPath}`);
  console.log(`   📊 Total de URLs: ${uniqueEntries.length}`);
  console.log(`      - Estáticas: ${staticEntries.length}`);
  console.log(`      - Categorias: ${categoryEntries.length}`);
  console.log(`      - Produtos: ${productEntries.length}`);
  console.log(`   ⏱  Tempo: ${elapsed}s`);
}

main().catch((error) => {
  console.error("❌ Falha ao gerar sitemap:", error);
  process.exit(1);
});
