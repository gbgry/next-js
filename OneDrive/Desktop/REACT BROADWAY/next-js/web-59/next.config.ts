import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "placehold.co", 
      },
      {
        hostname: "broadwayinfosys.com"
      },
      // {
      //   hostname: "*"
      // }
    ],
  },
};

export default nextConfig;