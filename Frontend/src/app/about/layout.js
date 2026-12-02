import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "About Barrie Mosque (Noor-Ul-Islam Ontario) | Mosque in Barrie, Ontario – Our Mission, History & Leadership | Serving Barrie & Simcoe County",
  description: "Learn about Barrie Mosque (Noor-Ul-Islam Ontario) at 155 Ferris Lane, Barrie: our mission, history and leadership serving Muslims across Barrie and Simcoe County.",
  path: '/about/',
});

export default function Layout({ children }) {
  return children;
}
