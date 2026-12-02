import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "Barrie Mosque Gallery | Photos of Our Mosque, Eid, Ramadan & Community Events in Barrie, Ontario",
  description: "Browse photos of Barrie Mosque in Barrie, Ontario: the mosque, Eid and Ramadan gatherings, and community events.",
  path: '/gallery/',
});

export default function Layout({ children }) {
  return children;
}
