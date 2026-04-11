import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/ra-dependency-evaluator",
  images: { unoptimized: true },
};

export default nextConfig;
