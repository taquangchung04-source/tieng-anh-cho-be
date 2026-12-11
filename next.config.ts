import type { NextConfig } from 'next';

const isGithubActions = process.env.GITHUB_ACTIONS === 'true';

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: isGithubActions ? '/tieng-anh-cho-be' : '',
  assetPrefix: isGithubActions ? '/tieng-anh-cho-be/' : '',
};

export default nextConfig;
