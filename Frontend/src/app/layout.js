import "@fontsource/quicksand";
import MyThemeProvider from '../components/ThemeProvider';
import '../styles/globals.scss';
import ClientLayout from "./ClientLayout";
import { SITE_URL, organizationSchema, pageMetadata } from '@/lib/seo';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: 'Best Mosque in Barrie | Barrie Mosque (Noor-Ul-Islam) | Zakat, Sadaqah, Donations, Janazah, Marriage, Islamic School Near Me | Serving Barrie, Newmarket, Orillia, Midland, Muskoka & Simcoe County',
    description: 'Barrie Mosque (Noor-Ul-Islam Ontario) at 155 Ferris Lane, Barrie: daily prayers and Jummah, Zakat and Sadaqah donations, Janazah, Nikah, Sunday and Arabic school. Registered charity 119058576RR0001.',
    path: '/',
  }),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <MyThemeProvider>
          <ClientLayout>
            {children}
          </ClientLayout>
        </MyThemeProvider>
      </body>
    </html>
  );
}
