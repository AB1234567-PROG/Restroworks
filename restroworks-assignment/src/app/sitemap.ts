import type { MetadataRoute } from 'next';
import { getPayloadClient } from '../../src/lib/getPayLoadClient'; // Utility to get Payload client
import { locales } from '../lib/config';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayloadClient();
  const pages = await payload.find({ collection: 'pages' });
  const baseUrl = 'https://restroworks-assignment.vercel.app';

  return pages.docs.flatMap((page) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}/${page.slug === 'home' ? '' : page.slug}`,
      lastModified: new Date(page.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: { languages: { es: `${baseUrl}/es/${page.slug}`, en: `${baseUrl}/en/${page.slug}` } },
    }))
  );
}