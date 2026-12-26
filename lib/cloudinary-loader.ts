"use client";

// Turns "/images/<project>/01.jpg" into a resized Cloudinary URL.
// Must match the public IDs written by scripts/upload-images.mjs.
export default function cloudinaryLoader({ src, width }: { src: string; width: number }) {
  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const id = src.replace(/^\/images\//, "personal-website/").replace(/\.\w+$/, "");
  return `https://res.cloudinary.com/${cloud}/image/upload/f_auto,q_auto,c_limit,w_${width}/${id}`;
}
