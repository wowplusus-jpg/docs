/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    '@wow/auth',
    '@wow/config',
    '@wow/database',
    '@wow/design-system',
    '@wow/types',
    '@wow/utils',
  ],
  eslint: {
    dirs: ['app', 'lib', 'components'],
  },
};

export default nextConfig;
