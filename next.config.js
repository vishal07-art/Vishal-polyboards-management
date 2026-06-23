/** @type {import('next').NextConfig} */
const nextConfig = {
  // The original UI is imperative DOM code mounted via useEffect; Strict Mode's
  // dev-only double-invoke would attach handlers twice, so we disable it.
  reactStrictMode: false,
};

module.exports = nextConfig;
