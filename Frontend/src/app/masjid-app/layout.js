import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "The Masjid App | Barrie Mosque Prayer Times, Iqamah, Events & Donations on Your Phone | Barrie, Ontario",
  description: "Get the Masjid App for Barrie Mosque: prayer and iqamah times, events, announcements and donations on your phone.",
  path: '/masjid-app/',
});

export default function Layout({ children }) {
  return children;
}
