import type { NextConfig } from "next";

// Settings for Next.js, the framework this site is built with.
// This is a small site of plain pages, so it needs almost no settings.
const nextConfig: NextConfig = {
  // Stop Next.js from creating an AGENTS.md file (notes for AI coding tools)
  // in this folder every time the site is run with "npm run dev".
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
