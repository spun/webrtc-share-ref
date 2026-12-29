import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  /* config options here */
};

export default nextConfig;
