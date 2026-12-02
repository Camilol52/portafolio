import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // "/" → "/es" (redirección permanente hecha por el servidor, sin página intermedia)
  async redirects() {
    return [{ source: "/", destination: "/es", permanent: true }];
  },
  // Sin el ícono "N" de desarrollo (estorba en las capturas de la imagen de vista previa)
  devIndicators: false,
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
