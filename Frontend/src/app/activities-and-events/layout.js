import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "Activities & Events at Barrie Mosque | Muslim Community Programs, Halaqa, Youth & Family Events in Barrie, Ontario",
  description: "Discover community programs, youth and family events and activities at Barrie Mosque in Barrie, Ontario. Everyone in the Muslim community is welcome to take part.",
  path: '/activities-and-events/',
});

export default function Layout({ children }) {
  return children;
}
