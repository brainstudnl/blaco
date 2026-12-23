import createMDX from '@next/mdx';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  // A player without a photo in public/images/users gets the placeholder.
  async rewrites() {
    return {
      fallback: [
        {
          source: '/images/users/:file',
          destination: '/images/users/Unnamed.jpeg',
        },
      ],
    };
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
