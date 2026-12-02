import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "Islamic Counseling Barrie | Faith-Based Personal, Family, Marriage & Youth Counselling at Barrie Mosque, Barrie Ontario",
  description: "Faith-based Islamic counselling in Barrie, Ontario: personal, family and marital, youth and convert counselling through Barrie Mosque.",
  path: '/islamic-counseling/',
});

export default function Layout({ children }) {
  return children;
}
