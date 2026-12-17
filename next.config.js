/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        // Serve images as they are, so visitors and crawlers don't use up
        // Vercel's Image Optimization quota.
        unoptimized: true,
        remotePatterns: [
            {
                hostname: "cdn.myanimelist.net"
            },
            {
                hostname: "avatars.githubusercontent.com"
            }
        ]
    },
}

module.exports = nextConfig
