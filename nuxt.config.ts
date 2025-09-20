export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  css: [
    '@/assets/styles/main.scss',
    '@/assets/styles/index.scss',
    '@/assets/styles/sticker.scss',
  ],

  typescript: {
    typeCheck: true,
    tsConfig: {
      compilerOptions: { strict: true }
    }
  }
});