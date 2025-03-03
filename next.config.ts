import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "singhexterior.ca"
      }
    ]
  }
};

export default nextConfig;
