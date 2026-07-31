import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel-friendly defaults for the ConstructFlow AI demo.
  // The app uses in-memory sample data for the UI, so the build does not
  // require a live database connection. The DB schema in src/db is provided
  // for future production use with a managed Postgres provider.
  reactStrictMode: true,
  poweredByHeader: false,

  // Allow large image domains if you swap placeholders for real photos later.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },

  // Ensure the Vercel build target picks the right packages.
  experimental: {
    optimizePackageImports: ["lucide-react", "recharts"],
  },
};

export default nextConfig;
