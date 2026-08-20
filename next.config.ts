import type { NextConfig } from "next";
import nextra from "nextra";

const withNextra = nextra({
  defaultShowCopyCode: true,
  contentDirBasePath: '/docs',
});

const nextConfig: NextConfig = {
  /* config options here — reactStrictMode, images, redirects, dll tetap di sini */
};

export default withNextra(nextConfig);