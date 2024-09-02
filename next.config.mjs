/** @type {import('next').NextConfig} */
import("./src/env.mjs");
const nextConfig = {
  // output: "export",
  reactStrictMode: true,
  pageExtensions: ["tsx", "mdx", "ts", "js"],
  basePath: process.env.NEXT_BASEURL,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "uploadthing.com",
      },
    ],
  },
};

export default nextConfig;
