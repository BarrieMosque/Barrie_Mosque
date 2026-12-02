import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "Login | Barrie Mosque",
  description: "Barrie Mosque login.",
  path: '/login/',
  noIndex: true,
});

export default function Layout({ children }) {
  return children;
}
