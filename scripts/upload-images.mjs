// Uploads every image used in content/projects.ts to Cloudinary.
//   npm run upload-images            upload (replaces older copies)
//   npm run upload-images -- --dry   only list what would be uploaded
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export function sign(params, secret) {
  const text = Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join("&");
  return createHash("sha1").update(text + secret).digest("hex");
}

async function main() {
  const root = new URL("../", import.meta.url);
  const content = await readFile(new URL("content/projects.ts", root), "utf8");
  const paths = [...new Set(content.match(/\/images\/[^"]+\.\w+/g))].sort();

  if (process.argv.includes("--dry")) {
    console.log(paths.join("\n"));
    console.log(`${paths.length} images`);
    return;
  }

  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const key = process.env.CLOUDINARY_API_KEY;
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (!cloud || !key || !secret) throw new Error("Fill in the three Cloudinary values in .env.local first.");

  async function upload(path) {
    const params = {
      invalidate: "true",
      overwrite: "true",
      public_id: path.replace(/^\/images\//, "personal-website/").replace(/\.\w+$/, ""),
      timestamp: String(Math.floor(Date.now() / 1000)),
    };
    const form = new FormData();
    for (const [k, v] of Object.entries(params)) form.set(k, v);
    form.set("api_key", key);
    form.set("signature", sign(params, secret));
    form.set("file", new Blob([await readFile(new URL(`public${path}`, root))]), path.split("/").pop());
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: "POST", body: form });
    if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 200)}`);
  }

  const queue = [...paths];
  const failed = [];
  await Promise.all(
    Array.from({ length: 5 }, async () => {
      for (let path; (path = queue.shift()); ) {
        try {
          await upload(path);
          console.log(`ok  ${path}`);
        } catch (error) {
          failed.push(path);
          console.error(`FAILED  ${path}: ${error.message}`);
        }
      }
    }),
  );
  console.log(`${paths.length - failed.length} of ${paths.length} uploaded`);
  if (failed.length) process.exitCode = 1;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => { console.error(error.message); process.exitCode = 1; });
}
