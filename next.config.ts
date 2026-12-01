import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['127.0.0.1', 'localhost'],
  images: {
    qualities: [100, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "framerusercontent.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/faq",
        destination: "/#faq",
        permanent: true,
      },
      {
        source: "/portfolio",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/work",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/solutions",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/solutions/:id",
        destination: "/products/:id",
        permanent: true,
      },
      {
        source: "/career/ai-engineer",
        destination: "/career",
        permanent: true,
      },
      {
        source: "/career/ai%20engineer",
        destination: "/career",
        permanent: true,
      },
      {
        source: "/career/devops%20engineer",
        destination: "/career/devops-engineer",
        permanent: true,
      },
      {
        source: "/sitemap",
        destination: "/sitemap.xml",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
