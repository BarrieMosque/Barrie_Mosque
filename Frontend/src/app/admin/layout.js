import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "Admin | Barrie Mosque",
  description: "Barrie Mosque admin area.",
  path: '/admin/',
  noIndex: true,
});

export default function Layout({ children }) {
  return children;
}
