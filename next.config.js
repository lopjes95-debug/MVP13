/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  experimental: {
    serverActions: true
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.rapyard.com",
        pathname: "/storage/v1/object/public/**"
      }
    ]
  }
};

module.exports = nextConfig;
