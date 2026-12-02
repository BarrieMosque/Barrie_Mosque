import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "Our Imam | Meet the Imam of Barrie Mosque, Barrie Ontario | Khutbah, Nikah, Janazah & Islamic Guidance",
  description: "Meet the Imam of Barrie Mosque in Barrie, Ontario, who leads prayers and gives Islamic guidance to the community.",
  path: '/our-imam/',
});

export default function Layout({ children }) {
  return children;
}
