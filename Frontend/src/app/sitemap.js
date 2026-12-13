import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

const ROUTES = [
  ['', 1.0],
  ['donate', 0.9],
  ['zakat', 0.9],
  ['prayer-times', 0.9],
  ['sadaqah', 0.8],
  ['zakat-al-fitr', 0.8],
  ['about', 0.8],
  ['contact', 0.8],
  ['funeral', 0.8],
  ['marriage', 0.8],
  ['sunday-school', 0.8],
  ['arabic-school', 0.7],
  ['masjid-app', 0.7],
  ['our-imam', 0.7],
  ['islamic-counseling', 0.6],
  ['reverts-to-islam', 0.6],
 // ['ramadan-calendar-2026', 0.6],
  ['umrah-services', 0.6],
  ['activities-and-events', 0.6],
  ['about-islam', 0.5],
  ['volunteer', 0.5],
  ['business-directory', 0.5],
  ['board-of-directors', 0.4],
  ['soni', 0.4],
  ['sports', 0.4],
  ['gallery', 0.3],
  ['principle-and-teachers', 0.3],
  ['become-a-teacher', 0.3],
  ['suggest-event', 0.3],
  ['social-media', 0.3],
];

export default function sitemap() {
  const lastModified = new Date();
  return ROUTES.map(([route, priority]) => ({
    url: route ? `${SITE_URL}/${route}/` : `${SITE_URL}/`,
    lastModified,
    changeFrequency: 'weekly',
    priority,
  }));
}
