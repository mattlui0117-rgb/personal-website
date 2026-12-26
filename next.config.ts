import type { NextConfig } from "next";

// With a Cloudinary cloud name in .env.local, images come from Cloudinary.
// Without one, they are served from /public as before.
const nextConfig: NextConfig = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
  ? { images: { loader: "custom", loaderFile: "./lib/cloudinary-loader.ts" } }
  : {};

export default nextConfig;
