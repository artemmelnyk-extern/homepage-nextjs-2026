/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    dangerouslyAllowSVG: true,
    domains: ["tailwindui.com", "images.unsplash.com", "eincode.com", "thrangra.sirv.com", "melnyk.fr"]
  }
}
/*
module.exports = nextConfig
*/

module.exports = {
  images: {
    loader: 'akamai',
    //domains: ["tailwindui.com", "images.unsplash.com", "eincode.com", "thrangra.sirv.com", "melnyk.fr"],
    path: '.',
  },
}
