/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // SWC minify is a release candidate in Next 12.2 and crashes (wasm
  // "unreachable") on Vercel's Node 22 build image, so use Terser instead.
  swcMinify: false,
}

module.exports = nextConfig
