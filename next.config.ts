import type { NextConfig } from "next";

// Only this site's own Blob store. The token reads vercel_blob_rw_<storeId>_<secret>.
const storeId = process.env.BLOB_READ_WRITE_TOKEN?.split("_")[3];

const nextConfig: NextConfig = {
  // Both stop Next.js writing AGENTS.md into the project.
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: `${storeId?.toLowerCase() || '*'}.public.blob.vercel-storage.com`,
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
