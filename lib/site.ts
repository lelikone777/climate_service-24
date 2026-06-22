const configuredUrl = process.env.APP_URL?.startsWith("http")
  ? process.env.APP_URL
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const siteUrl = configuredUrl.replace(/\/$/, "");

