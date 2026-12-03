// Placeholder until CCP confirms the real date. Single constant.
export const ANNIVERSARY = '2027-01-15T00:00:00+05:30'
// Override with NEXT_PUBLIC_STRAPI_URL. Without it, production builds use the live CMS (a localhost default silently
// fell back to mock data on Vercel) and dev uses local Strapi.
export const STRAPI =
  process.env.NEXT_PUBLIC_STRAPI_URL ?? (process.env.NODE_ENV === 'production' ? 'https://strapi.highparkhotel.com' : 'http://localhost:1337')
export const REGISTER_URL = 'https://platform.ccp.lk/ccplk/public/'
