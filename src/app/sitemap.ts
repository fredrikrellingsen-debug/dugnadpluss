import type { MetadataRoute } from 'next';
import { getAllPublicSellers, getAllTeams } from '@/lib/store';

export const dynamic = 'force-dynamic';

function resolveBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dugnadpluss.no';
  const cleaned = raw.trim().replace(/\/+$/, '');
  return cleaned || 'https://dugnadpluss.no';
}

function toValidDate(isoDate: string, fallback: Date): Date {
  const timestamp = Date.parse(isoDate);
  return Number.isNaN(timestamp) ? fallback : new Date(timestamp);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = resolveBaseUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/produkter`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/kalkulator`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/slik-fungerer-det`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/kom-i-gang`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/min-side`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/personvern`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const teamRoutes: MetadataRoute.Sitemap = getAllTeams().map((team) => ({
    url: `${baseUrl}/lag/${team.slug}`,
    lastModified: toValidDate(team.createdAt, now),
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  const sellerRoutes: MetadataRoute.Sitemap = getAllPublicSellers().map((seller) => ({
    url: `${baseUrl}/selger/${seller.sellerSlug}`,
    lastModified: toValidDate(seller.createdAt, now),
    changeFrequency: 'daily',
    priority: 0.7,
  }));

  return [...staticRoutes, ...teamRoutes, ...sellerRoutes];
}
