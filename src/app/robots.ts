import type { MetadataRoute } from 'next';

function resolveBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dugnadpluss.no';
  const cleaned = raw.trim().replace(/\/+$/, '');
  return cleaned || 'https://dugnadpluss.no';
}

export default function robots(): MetadataRoute.Robots {
  const baseUrl = resolveBaseUrl();

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
