import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "Sports at Barrie Mosque | Muslim Youth Sports & Recreation in Barrie, Ontario",
  description: "Muslim youth sports and recreation at Barrie Mosque in Barrie, Ontario. See what is on and how to join in.",
  path: '/sports/',
});

export default function Layout({ children }) {
  return children;
}
