import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "https://imgur.com" },
      { protocol: "https", hostname: "api.escuelajs.co" },
      {
        protocol: "https",
        hostname: "ctppxztfz8.execute-api.us-west-2.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;
