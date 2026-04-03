/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "oogkgfmudksbeqbgmswt.supabase.co",
      },
    ],
  },
};

export default nextConfig;
