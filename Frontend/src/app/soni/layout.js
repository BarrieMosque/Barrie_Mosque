import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "Sisters of Noor-ul-Islam (SONI) | Muslim Women's Group at Barrie Mosque, Barrie Ontario",
  description: "Sisters of Noor-ul-Islam (SONI) is the women's group at Barrie Mosque in Barrie, Ontario. Learn about programs and how to get involved.",
  path: '/soni/',
});

export default function Layout({ children }) {
  return children;
}
