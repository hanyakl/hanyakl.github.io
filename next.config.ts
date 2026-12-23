import type { NextConfig } from "next";

const invokedScript = process.argv[1]?.split(/[\\/]/).pop();
const isNextCli = invokedScript === "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  ...(isNextCli && {
    turbopack: {
      resolveAlias: {
        "cloudflare:workers": "./lib/cloudflare-workers-next-shim.ts"
      }
    }
  })
};

export default nextConfig;
