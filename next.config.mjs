/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // Dangerously allow production builds to successfully complete even if
    // your project has TypeScript type-check errors.
    ignoreBuildErrors: true,
  },
  eslint: {
    // Ignore ESLint errors during production builds.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
