import type { NextConfig } from "next";

const defaultSiteUrl = "https://jishnu5599.github.io/my-portfolio";
const deploymentUrl = process.env.NEXT_PUBLIC_SITE_URL ?? defaultSiteUrl;
const basePath =
  process.env.NODE_ENV === "production"
    ? new URL(deploymentUrl).pathname.replace(/\/$/, "")
    : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
};

export default nextConfig;
