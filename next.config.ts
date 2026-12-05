import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    inlineCss: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "s3.harisoncleyton.tech",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
