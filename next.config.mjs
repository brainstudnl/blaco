import createMDX from '@next/mdx';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  // A player without a photo gets a see-through image, so the initials under it
  // show and the browser logs no failed request.
  async rewrites() {
    return {
      fallback: [
        {
          source: '/images/users/:file',
          destination: '/images/no-photo.png',
        },
      ],
    };
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
