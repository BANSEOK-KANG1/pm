import type { NextConfig } from "next";

// GitHub Pages: https://github.com/BANSEOK-KANG1/pm
// Repository Variables: BASE_PATH=/pm, SITE_URL=https://banseok-kang1.github.io
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
