import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  experimental: { turbopackPluginRuntimeStrategy: "workerThreads" },
};
export default config;
