/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pure static site: Vercel serves the files in out/, nothing runs on a server.
  output: 'export',
  reactStrictMode: true,
}

module.exports = nextConfig
