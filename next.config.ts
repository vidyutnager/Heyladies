import type { NextConfig } from "next";

// GitHub Pages project site. Set only for that build so local dev stays at /.
const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? "/Heyladies" : "";

const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};

export default nextConfig;
