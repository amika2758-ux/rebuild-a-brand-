/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "upload.wikimedia.org", pathname: "/**" },
      { protocol: "https", hostname: "commons.wikimedia.org", pathname: "/**" },
      { protocol: "https", hostname: "www.keralatourism.org", pathname: "/**" },
      { protocol: "https", hostname: "kalamandalam.edu.in", pathname: "/**" },
      { protocol: "https", hostname: "webfiles.amrita.edu", pathname: "/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "tripxl.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
