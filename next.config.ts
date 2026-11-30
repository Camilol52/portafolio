import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // "/" → "/es" (redirección permanente hecha por el servidor, sin página intermedia)
  async redirects() {
    return [{ source: "/", destination: "/es", permanent: true }];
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
