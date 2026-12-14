export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  runtimeConfig: {
    public: {
      productsApi: 'http://127.0.0.1:3021/api/products',
      analyticsApi: 'http://127.0.0.1:3021/api/analytics/summary'
    }
  },
  ssr: true,
  css: ['~/styles/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'solara — Digital Store',
      meta: [
        {
          name: 'description',
          content: 'Интернет-магазин цифровых товаров solara'
        }
      ]
    }
  },
  routeRules: {
    '/': { redirect: '/products' },
    '/products': { ssr: true, prerender: false },
    '/products/**': { ssr: true, prerender: false }
  },
  nitro: {
    prerender: {
      crawlLinks: false,
      routes: []
    }
  }
})
