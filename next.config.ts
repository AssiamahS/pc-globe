import type { NextConfig } from "next";

// GitHub Pages serves the site at https://<user>.github.io/<repo>/, so we
// need static export, a base path, and unoptimized images.
const isProd = process.env.NODE_ENV === "production";
const repoBase = "/pc-globe";

const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: false,
  reactCompiler: true,
  basePath: isProd ? repoBase : "",
  assetPrefix: isProd ? repoBase : "",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
