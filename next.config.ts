import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit .next/standalone — a self-contained server plus only the traced
  // node_modules, so the container image stays small. See the Dockerfile.
  output: "standalone",
};

export default nextConfig;
