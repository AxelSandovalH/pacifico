import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF primero, WebP de respaldo
    formats: ["image/avif", "image/webp"],
    // 90 para las fotos grandes de producto, donde la compresión se nota
    qualities: [75, 90],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
