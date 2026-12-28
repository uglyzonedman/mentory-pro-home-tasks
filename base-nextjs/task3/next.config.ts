import type { NextConfig } from "next";

// На GitHub Pages сайт живёт в подпапке: scripts/build-site.mjs передаёт её через BASE_PATH
// и забирает статический экспорт из out/. cacheComponents со static export пока несовместим.
const basePath = process.env.BASE_PATH;
const isExport = basePath !== undefined;

const nextConfig: NextConfig = {
  // Основное решение — *.server.ts(x). Для экспорта без сервера вместо них берутся *.static.tsx.
  pageExtensions: isExport
    ? ["static.tsx", "tsx"]
    : ["server.tsx", "server.ts", "tsx"],
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: !isExport,
  partialPrefetching: !isExport,
  ...(isExport && {
    output: "export",
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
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
