/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.DZONGA_LOCAL_DIST === '1'
    ? { distDir: '.cache/phase7-local' }
    : {}),
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [45, 75],
  },
};

export default nextConfig;
