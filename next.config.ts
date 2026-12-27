import type { NextConfig } from "next";

// Cloudflare Pages sets CF_PAGES while it builds. The site is published there as plain files,
// and its redirects and headers come from the cloudflare/ folder.
const onCloudflare = process.env.CF_PAGES === "1";

const nextConfig: NextConfig = onCloudflare
  ? { output: "export", images: { unoptimized: true } }
  : {
      async redirects() {
        return [
          {
            source: "/app-ads.txt",
            destination: "/ads.txt",
            permanent: true,
          },
        ];
      },
    };

export default nextConfig;
