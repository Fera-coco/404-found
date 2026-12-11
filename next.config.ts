import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [{ source: "/s/:section", destination: "/:section", permanent: true }];
  },
};

export default nextConfig;
