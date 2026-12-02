import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "Board of Directors | Barrie Mosque (Noor-Ul-Islam Ontario) Leadership Team | Mosque in Barrie, Ontario",
  description: "Meet the Board of Directors of Barrie Mosque (Noor-Ul-Islam Ontario), the volunteer leadership team serving the Muslim community in Barrie, Ontario.",
  path: '/board-of-directors/',
});

export default function Layout({ children }) {
  return children;
}
