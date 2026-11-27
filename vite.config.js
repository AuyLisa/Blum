import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "images/**/*.{png,jpg,jpeg,svg,webp,gif}", // ← ВСЕ картинки
        "fonts/**/*.{woff,woff2,ttf,otf}", // ← все шрифты
        "favicon.ico",
      ],
      manifest: {
        name: "Blum — цветочный магазин",
        short_name: "Blum",
        description: "Свежие букеты с доставкой",
        theme_color: "#ffd6e7",
        background_color: "#ffffff",
        display: "standalone",
        start_url: "/",
        scope: "/",
        lang: "ru",
        icons: [
          {
            src: "/images/basic/icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/images/basic/icon-512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "/images/basic/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
    }),
  ],
});
