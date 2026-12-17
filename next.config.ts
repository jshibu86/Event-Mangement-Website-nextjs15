import type { NextConfig } from "next";

// Photos come from Laravel (storage/app/public/site/...), so Next.js must be told
// which address it may load images from: the one in NEXT_PUBLIC_API_URL.
const api = process.env.NEXT_PUBLIC_API_URL
  ? new URL(process.env.NEXT_PUBLIC_API_URL)
  : null;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: api
      ? [
          {
            protocol: api.protocol.replace(":", "") as "http" | "https",
            hostname: api.hostname,
            port: api.port,
            pathname: "/**",
          },
        ]
      : [],
  },

  // Service worker must never be cached, or users won't get updates to it.
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
    ];
  },
};

export default nextConfig;
