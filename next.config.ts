import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";

// The name of this release, made from the files the site is built from. The
// pages carry it, so that a page and the files kept on a phone always belong
// together (see scripts/service-worker.js).
function releaseName(): string {
  const hash = createHash("sha256");
  const add = (path: string) => hash.update(path).update(readFileSync(path));
  for (const folder of ["src", "public"]) {
    const files = readdirSync(folder, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => join(entry.parentPath, entry.name))
      .sort();
    files.forEach(add);
  }
  ["next.config.ts", "package-lock.json", "scripts/service-worker.js"].forEach(add);
  return hash.digest("hex").slice(0, 16);
}

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  env: { SITE_RELEASE: releaseName() },
  // Two languages mean two root layouts; this gives them one shared page for unknown addresses.
  experimental: { globalNotFound: true },
};

export default nextConfig;
