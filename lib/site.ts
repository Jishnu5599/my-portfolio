const vercelDeploymentUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const FALLBACK_SITE_URL = vercelDeploymentUrl
  ? `https://${vercelDeploymentUrl}`
  : "http://localhost:3000";

function normalizeSiteUrl(value: string | undefined, fallback: string) {
  if (!value) {
    return fallback;
  }

  try {
    const url = new URL(value.includes("://") ? value : `https://${value}`);
    return url.toString().replace(/\/$/, "");
  } catch {
    return fallback;
  }
}

export const siteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL, FALLBACK_SITE_URL);
export const metadataBase = new URL(siteUrl);
