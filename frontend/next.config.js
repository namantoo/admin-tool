/** @type {import('next').NextConfig} */
const nextConfig = {
  // Required for the standalone Docker build
  output: "standalone",
};

module.exports = nextConfig;
