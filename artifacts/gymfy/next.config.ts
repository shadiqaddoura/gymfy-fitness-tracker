import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The workspace preview is served from a proxied domain.
  allowedDevOrigins: process.env.REPLIT_DEV_DOMAIN
    ? [process.env.REPLIT_DEV_DOMAIN]
    : [],
  // The floating dev badge covers the Home tab of the bottom navigation.
  devIndicators: false,
  turbopack: { root: path.resolve(process.cwd(), '../..') },
};

export default nextConfig;
