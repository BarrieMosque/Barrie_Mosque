import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "Principal & Teachers | Barrie Islamic Sunday School at Barrie Mosque, Barrie Ontario",
  description: "Meet the principal and teachers of the Barrie Islamic Sunday School (BISS) at Barrie Mosque in Barrie, Ontario.",
  path: '/principle-and-teachers/',
});

export default function Layout({ children }) {
  return children;
}
