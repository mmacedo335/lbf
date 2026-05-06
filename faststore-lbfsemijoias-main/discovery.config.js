module.exports = {
  seo: {
    title: "LBF Joias",
    description: "LBF Joias - Semi Joias de Qualidade",
    titleTemplate: "%s | LBF Joias",
    author: "LBF Joias",
  },

  // Theming
  theme: "custom-theme",

  // Ecommerce Platform
  platform: "vtex",

  // Platform specific configs for API
  api: {
    storeId: "lbfsemijoias",
    workspace: "master",
    environment: "vtexcommercestable",
    hideUnavailableItems: false,
    incrementAddress: false,
  },

  // Default session
  session: {
    currency: {
      code: "BRL",
      symbol: "R$",
    },
    locale: "pt-BR",
    channel: '{"salesChannel":1,"regionId":""}',
    country: "BRA",
    deliveryMode: null,
    addressType: null,
    postalCode: null,
    geoCoordinates: null,
    person: null,
  },

  cart: {
    id: "",
    items: [],
    messages: [],
    shouldSplitItem: true,
  },

  // Production URLs
  storeUrl: "https://www.lbfjoias.com.br",
  secureSubdomain: "https://www.lbfjoias.com.br",
  checkoutUrl: "https://www.lbfjoias.com.br/checkout",
  loginUrl: "https://www.lbfjoias.com.br/api/io/login",
  accountUrl: "https://www.lbfjoias.com.br/api/io/account",

  previewRedirects: {
    home: "/",
    plp: "/brincos",
    search: "/s?q=LBF%20SEMIJOIAS",
    pdp: "/brinco-longo-dourado-organico-com-madreperola-viva-glow/p",
  },

  // Lighthouse CI
  lighthouse: {
    server: process.env.BASE_SITE_URL || "http://localhost:3000",
    pages: {
      home: "/",
      pdp: "/brinco-longo-dourado-organico-com-madreperola-viva-glow/p",
      collection: "/brincos",
    },
  },
  // E2E CI
  cypress: {
    pages: {
      home: "/",
      pdp: "/brinco-longo-dourado-organico-com-madreperola-viva-glow/p",
      collection: "/brincos",
      collection_filtered:
        "/brincos/?category-1=brincos&brand=LBF%20SEMIJOIAS&facets=category-1%2Cbrand%27",
      search: "/s?q=LBF%20SEMIJOIAS",
    },
    browser: "electron",
  },

  analytics: {
    // https://developers.google.com/tag-platform/tag-manager/web#standard_web_page_installation,
    gtmContainerId: undefined,
  },

  experimental: {
    nodeVersion: 18,
    cypressVersion: 12,
  },

  vtexHeadlessCms: {
    webhookUrls: [
      "https://lbfsemijoias.myvtex.com/cms-releases/webhook-releases",
    ],
  },

  async rewrites() {
    return [
      {
        source: "/api/dataentities/:path*",
        destination: "https://lbfsemijoias.myvtex.com/api/dataentities/:path*",
      },
      {
        source: "/api/checkout/pub/orderForm/:path*",
        destination:
          "https://secure.lbfsemijoias.com.br/api/checkout/pub/orderForm/:path*",
      },
      {
        source: "/api/checkout/pub/orderForms/simulation",
        destination:
          "https://lbfsemijoias.vtexcommercestable.com.br/api/checkout/pub/orderForms/simulation",
      },
      {
        source: "/vtex/api/:path*",
        destination: `https://lbfsemijoias.myvtex.com/api/:path*`,
      },
      {
        source: "/api/catalog_system/pub/products/crossselling/suggestions/:id",
        destination:
          "https://lbfsemijoias.myvtex.com/api/catalog_system/pub/products/crossselling/suggestions/:id",
      },
      {
        source: "/api/catalog_system/pub/products/search",
        destination:
          "https://lbfsemijoias.myvtex.com/api/catalog_system/pub/products/search",
      },
      {
        source: "/robots.txt",
        destination: "/robots.txt",
      },
      {
        source: "/sitemap.xml",
        destination: "/sitemap.xml",
      },
    ];
  },
};
