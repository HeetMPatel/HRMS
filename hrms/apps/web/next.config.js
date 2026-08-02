/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Workspace packages (@hrms/types) ship raw TypeScript, not compiled JS.
  // Next.js excludes node_modules from its build pipeline by default, and
  // npm workspaces symlink local packages into node_modules — so without
  // this, importing @hrms/types would fail to build.
  transpilePackages: ["@hrms/types"],
};

module.exports = nextConfig;
