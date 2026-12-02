import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "Muslim Business Directory Barrie | Halal & Muslim-Owned Businesses in Barrie and Simcoe County | Barrie Mosque",
  description: "Find and connect with local Muslim and halal businesses in Barrie and Simcoe County through the Barrie Mosque business directory.",
  path: '/business-directory/',
});

export default function Layout({ children }) {
  return children;
}
