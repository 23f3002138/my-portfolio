import type { NextConfig } from 'next';

// Static export: `npm run build` writes a plain HTML/CSS/JS site to ./out.
// For a GitHub Pages project site (https://<user>.github.io/my-portfolio) set
// NEXT_PUBLIC_BASE_PATH=/my-portfolio at build time (the workflow does this).
// Leave it empty for a custom domain, Vercel or Netlify.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
