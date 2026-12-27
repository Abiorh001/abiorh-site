import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // The still from the SysConf talk, and nothing else.
    remotePatterns: [
      new URL("https://i.ytimg.com/vi/1Y1q_zqmRu4/maxresdefault.jpg"),
    ],
  },
};

export default nextConfig;
