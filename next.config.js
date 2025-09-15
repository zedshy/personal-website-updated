/** @type {import('next').NextConfig} */
const nextConfig = {
  // Add security headers to prevent extension interference
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ];
  },
  // Disable source maps in production to reduce extension interference
  productionBrowserSourceMaps: false,
};

module.exports = nextConfig;
