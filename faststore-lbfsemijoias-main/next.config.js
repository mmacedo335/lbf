/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lbfsemijoias.vtexassets.com",
      },
    ],
  },
};

module.exports = nextConfig;
