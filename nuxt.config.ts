// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },   
  robots: {
    robotsTxt: false
  },
  devServer: {
      host: '0.0.0.0',
      port: 3001
  },
  routeRules: {
    '/**': { cors: true }
  },
  modules: ['usebootstrap'],
  app: {
    //baseURL: '/dbtman/pub/',
    baseURL: '/pianificazione/',
  },
  css: [
    '~/assets/bifonts.css',
    '~/public/bootstrap-italia/css/bootstrap-italia.min.css',
    '~/assets/styles.css',
    //'~/assets/font-override.css',
    //'bootstrap-italia/dist/css/bootstrap-italia.min.css'
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          silenceDeprecations: [
            'mixed-decls',
            'color-functions',
            'global-builtin'
          ]
        }
      }
    }
  },
  runtimeConfig: {
    public: {
      //host: 'https://urbanistica.comune.padova.it',
      //rapperProxy: 'http://10.10.21.50:8989/pua/',
      //downloadHelper: 'https://urbanistica.comune.padova.it/dbtman/codifica/documenti/?target=',
      
      host: 'https://urbanistica.comune.padova.it',
      rapperProxy: 'https://urbanistica.comune.padova.it/dbtman/',
      downloadHelper: 'https://urbanistica.comune.padova.it/dbtman/codifica/documenti/?target=',

      //rapperProxy: 'https://rapper.comune.padova.it/proxy/',
      //rapperProxy: 'https://rapper.comune.padova.it/dbtman/',
      //downloadHelper: 'https://rapper.comune.padova.it/dbtman/documenti/?target=',
      //rapperProxy: 'http://10.10.21.50:1338/dbtman/',
      //downloadHelper: 'http://10.10.21.50:1338/dbtman/documenti/?target=',
    }
  }
})
