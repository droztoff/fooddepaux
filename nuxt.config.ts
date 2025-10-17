export default defineNuxtConfig({
  typescript: {
    shim: false,
  },

  devtools: {
    enabled: false,
  },

  css: ["@/assets/styles/main.scss", "swiper/css"],

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "@/assets/styles/_global-utils.scss" as *;',
          api: "modern-compiler",
        },
      },
    },
  },

  app: {
    head: {
      charset: "utf-8",
      title: "FoodDepaux",
      htmlAttrs: {
        lang: "en",
      },
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "theme-color",
          content: "#0e0e0e",
        },
        {
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          property: "og:image:width",
          content: "600",
        },
        {
          property: "og:image:height",
          content: "314",
        },
        {
          property: "og:image:type",
          content: "image/jpeg",
        },
        {
          property: "og:site_name",
          content: "FoodDepaux",
        },
        {
          property: "og:type",
          content: "website",
        },
        {
          name: "title",
          content: "FoodDepaux",
        },
        {
          name: "description",
          content: "FoodDepaux description",
        },
      ],
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
    },
  },

  runtimeConfig: {
    public: {
      dev_mode: Boolean(process.env.DEV_MODE),
    },
  },

  compatibilityDate: "2025-01-02",
})
