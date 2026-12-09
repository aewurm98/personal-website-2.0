/** @type {import('next').NextConfig} */
const nextConfig = {
  // Projects live in one section on the home page. Browsers keep the #fragment across a redirect,
  // so CV links like /projects#steward land on /#steward, where the section opens that card.
  async redirects() {
    return [{ source: '/projects', destination: '/', permanent: false }];
  },
  async headers() {
    return [
      {
        source: '/:all*(svg|ico|png)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate',
          },
        ],
      },
    ];
  },
  env: {
    NEXT_PUBLIC_EMAILJS_SERVICE_ID: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
    NEXT_PUBLIC_EMAILJS_TEMPLATE_ID: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
    NEXT_PUBLIC_EMAILJS_PUBLIC_KEY: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
  },
};

export default nextConfig;
