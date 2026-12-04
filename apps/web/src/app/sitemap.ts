import type { MetadataRoute } from 'next';
import { config } from '../lib/content';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap { return [{ url: config.siteUrl + config.basePath + '/', changeFrequency: 'monthly', priority: 1 }]; }
