import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // TODO: Add the API image host.
    remotePatterns: [],
  },
};

export default nextConfig;
