import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Portfolio berisi konten statis; cache components & partial prefetching
  // tidak diperlukan dan memudahkan build di lingkungan Termux.
  cacheComponents: false,
  partialPrefetching: false,
};

export default nextConfig;
