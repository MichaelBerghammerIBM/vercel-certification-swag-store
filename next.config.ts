import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  cacheLife: {
    // Catalog data: serve from cache for 5 min, refresh in the background after 15 min.
    products: { stale: 300, revalidate: 900, expire: 3600 },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i8qy5y6gxkdgdcv9.public.blob.vercel-storage.com",
        pathname: "/storefront/**",
      },
    ],
    deviceSizes: [640, 768, 1024, 1280, 1536],
    imageSizes: [64, 128, 256, 384],
    qualities: [75],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
