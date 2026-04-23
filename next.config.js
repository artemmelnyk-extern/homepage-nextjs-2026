/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    // Static export (output: 'export') requires unoptimized: true — no server-side image processing available on shared hosting.
    unoptimized: true,
    dangerouslyAllowSVG: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'tailwindui.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'eincode.com' },
      { protocol: 'https', hostname: 'thrangra.sirv.com' },
      { protocol: 'https', hostname: 'melnyk.fr' },
    ]
  }
}

module.exports = nextConfig