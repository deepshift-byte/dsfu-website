import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: false },
  experimental: { serverActions: { bodySizeLimit: "12mb" } },
};

export default nextConfig;
