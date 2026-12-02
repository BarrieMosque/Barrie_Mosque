import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "About Islam | Learn the Five Pillars, Beliefs & Practices of Islam at Barrie Mosque, Barrie Ontario | Visit Your Local Mosque",
  description: "New to Islam or curious? Learn the basics, beliefs and practices of Islam, and visit Barrie Mosque at 155 Ferris Lane, Barrie, Ontario to ask questions.",
  path: '/about-islam/',
});

export default function Layout({ children }) {
  return children;
}
