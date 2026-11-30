import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // The floating dev indicator overlaps the bottom-corner app badges in previews.
  devIndicators: false,
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  // The stage copy (SITE_NOINDEX=1 on its Vercel project) must never compete with the public site in search.
  async headers() {
    if (process.env.SITE_NOINDEX !== "1") return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default withNextIntl(nextConfig);
