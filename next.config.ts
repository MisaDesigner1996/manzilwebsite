import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  allowedDevOrigins: [
    '127.0.0.1',
    'localhost',
    '**.localhost',
    '**.run.app',
    '**.proxy.googlers.com',
  ],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
