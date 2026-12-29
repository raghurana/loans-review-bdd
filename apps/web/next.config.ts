import type { NextConfig } from 'next';

const config: NextConfig = {
  env: {
    NEXT_PUBLIC_AMPLIFY_URL: process.env.AMPLIFY_BACKEND_URL,
    NEXT_PUBLIC_AMPLIFY_KEY: process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY,
  },
  devIndicators: false,
  transpilePackages: ['@loans/core'],
};

export default config;
