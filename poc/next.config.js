/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['api.dicebear.com'],
  },
  eslint: {
    // Ignore ESLint during builds (for faster deployment)
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
