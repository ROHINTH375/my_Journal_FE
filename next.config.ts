import type { NextConfig } from "next";

// Repo is a GitHub Pages *project* page (username.github.io/my_Journal_FE/),
// so assets need the repo name as a base path when built in CI.
// Locally (npm run dev / plain `next build`) this stays empty.
const repoBasePath = process.env.GITHUB_PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: repoBasePath,
  assetPrefix: repoBasePath,
  images: {
    // next/image's default loader needs a server; static export can't run one.
    unoptimized: true,
  },
};

export default nextConfig;
