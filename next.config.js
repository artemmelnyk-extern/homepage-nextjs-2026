/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  path: '.',
  images: {
    dangerouslyAllowSVG: true,
    domains: ["tailwindui.com", "images.unsplash.com", "eincode.com", "thrangra.sirv.com", "melnyk.fr"]
  }
}

module.exports = nextConfig


module.exports = {
  output: 'export', // Enables static HTML export
  images: {
    unoptimized: true, // Disable image optimization for static export
  },
};

/*
module.exports = {
  images: {
    loader: 'akamai',
    path: '.',
  },
}
*/