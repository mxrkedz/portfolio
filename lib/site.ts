// Vercel provides the production domain at build time and at run time.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = host ? `https://${host}` : 'http://localhost:3000';
