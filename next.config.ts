import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'learn.smktelkom-mlg.sch.id',
        pathname: '/toko/**',
      },
    ],
  },
};

export default nextConfig;