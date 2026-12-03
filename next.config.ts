import type { NextConfig } from 'next'
const config: NextConfig = {
  images: {
    // local Strapi (localhost:1337) resolves to a private IP; allow only in dev
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== 'production',
    remotePatterns: [
    { protocol: 'http', hostname: 'localhost' },
    { protocol: 'https', hostname: 'strapi.highparkhotel.com' },
    { protocol: 'https', hostname: 'ccp.lk' },
    { protocol: 'https', hostname: '*.wp.com' },
  ] },
}
export default config
