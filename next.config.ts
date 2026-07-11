import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.mysoundx.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "mysoundx.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
