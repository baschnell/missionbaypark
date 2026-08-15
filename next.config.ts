import type { NextConfig } from "next";

const htmlRedirects = [
  "about",
  "engage",
  "progress",
  "press",
  "donate",
  "recurring",
  "leadership",
  "advocacy",
  "privacy",
  "pr-launch",
  "report-ab2525",
  "report-budget-trajectory",
] as const;

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      ...htmlRedirects.map((slug) => ({
        source: `/${slug}.html`,
        destination: `/${slug}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
