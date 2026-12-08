import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // generates a fully static site in /out
  trailingSlash: true, // /about/ -> /about/index.html (works on any static host)
  images: { unoptimized: true }, // required for static export
};

export default nextConfig;
