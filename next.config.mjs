/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export so the site deploys to Cloudflare Pages, Vercel, or any
  // static host with zero config. `npm run build` produces an `out/` folder.
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
  trailingSlash: true,
  // Pin the workspace root to this folder (a stray lockfile lives in the
  // parent home directory, which otherwise confuses Next's root detection).
  outputFileTracingRoot: import.meta.dirname,
};

export default nextConfig;
