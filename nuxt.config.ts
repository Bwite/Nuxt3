// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules:['@nuxtjs/tailwindcss'],
  app: {
    head: {
      title: 'Nuxt 3 E-Commerce',
      meta: [
        { name: 'description', content: 'Nuxt 3 E-Commerce Application' }],
      link: [
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/icon?family=Material+icons' }
  ]}
  },
  runtimeConfig: { 
    currencykey: process.env.CURRENCY_API_KEY
  }
})
