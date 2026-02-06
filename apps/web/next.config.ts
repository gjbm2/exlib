import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@exlib/core'],
  images: {
    remotePatterns: [
      { hostname: 'covers.openlibrary.org' },
      { hostname: 'books.google.com' },
    ],
  },
};

export default nextConfig;
