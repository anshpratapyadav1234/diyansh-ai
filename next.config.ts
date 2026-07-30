import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Existing legacy lint findings should not block Vercel deployments.
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
    ],
  },
};

export default nextConfig;
