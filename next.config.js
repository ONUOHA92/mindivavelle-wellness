/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Images are hotlinked from the original site's CDN.
    // Download them into /public and swap the URLs in lib/site.ts to self-host.
    remotePatterns: [{ protocol: "https", hostname: "vibe.filesafe.space" }],
  },
};
module.exports = nextConfig;
