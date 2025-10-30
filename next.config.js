/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enables React's Strict Mode for better error checking in development.
  reactStrictMode: true,

  // (Optional) Example: Allow images from a specific remote domain
  // images: {
  //   remotePatterns: [
  //     {
  //       protocol: 'https',
  //       hostname: 'avatars.example.com',
  //       port: '',
  //       pathname: '/**',
  //     },
  //   ],
  // },
  
  // (Optional) Example: Set up a rewrite to proxy API requests
  // async rewrites() {
  //   return [
  //     {
  //       source: '/api/:path*',
  //       destination: 'http://localhost:8000/api/:path*', // Proxy to Flask backend
  //     },
  //   ];
  // },

  // (Optional) Example: Set up a redirect
  // async redirects() {
  //   return [
  //     {
  //       source: '/old-path',
  //       destination: '/new-path',
  //       permanent: true,
  //     },
//   S  ];
  // },
};

module.exports = nextConfig;

// We've completed the Next.js configuration. The next file is the **`.env.local`** file, which will contain the actual secret values (as opposed to the example file). Shall we implement that now?