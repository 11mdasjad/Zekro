import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Native Next.js runs on Node.js; Cloudflare bindings exist only in Vinext.
  webpack(config, { webpack }) {
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(
        /^cloudflare:workers$/,
        path.resolve(process.cwd(), "lib/cloudflare-env.node.ts"),
      ),
    );
    return config;
  },
};

export default nextConfig;
