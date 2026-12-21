import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/accounting-demo",
  images: {
    unoptimized: true,
  },
  redirects: async () => [
    {
      source: "/",
      destination: "/accounting-demo",
      basePath: false,
      permanent: false,
    },
  ],
};

export default nextConfig;
