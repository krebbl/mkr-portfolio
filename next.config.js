/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
images: {
    remotePatterns: [
        {
            protocol: 'https',
            hostname: 'a.storyblok.com',
            port: '',
            search: '',
        },
    ],
},
    async redirects() {
        return [
            {
                source: '/home',
                destination: '/',
                permanent: true, // Use permanent: true for a 308 permanent redirect (good for SEO)
            },
        ];
    }
}

module.exports = nextConfig
