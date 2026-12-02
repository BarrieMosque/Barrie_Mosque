import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "Suggest an Event | Propose a Program or Event at Barrie Mosque, Barrie Ontario",
  description: "Have an idea for a program or event? Propose it to Barrie Mosque in Barrie, Ontario using our online form.",
  path: '/suggest-event/',
});

export default function Layout({ children }) {
  return children;
}
