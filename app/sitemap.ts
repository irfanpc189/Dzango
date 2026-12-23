import type { MetadataRoute } from 'next';
import { destinations } from '../data/destinations';
import { states } from '../data/states';
import { SITE_URL } from '../lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/explore`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/films`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE_URL}/states`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/credits`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
  ];

  const publishedDestinations: MetadataRoute.Sitemap = destinations
    .filter((d) => d.status === 'published')
    .map((d) => ({
      url: `${SITE_URL}/destinations/${d.id}`,
      lastModified: d.lastVerified ? new Date(d.lastVerified) : now,
      changeFrequency: 'monthly',
      priority: 0.8,
    }));

  const stateRoutes: MetadataRoute.Sitemap = states.map((s) => ({
    url: `${SITE_URL}/states/${s.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...publishedDestinations, ...stateRoutes];
}
