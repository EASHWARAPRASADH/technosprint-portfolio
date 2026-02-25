/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "cdn.sanity.io",
            },
            {
                protocol: "https",
                hostname: "images.unsplash.com",
            },
        ],
    },
    webpack: (config) => {
        // Handling Three.js specifics if needed, usually glsl loaders but prompt didn't strictly require local shaders.
        return config;
    },
};

export default nextConfig;
