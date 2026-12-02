import Link from 'next/link';
import Slide from '@/components/Home/HomeSlide';
import HomeTitle from '@/components/Home/HomeTitle';
import NamazTimings from '@/components/Home/NamazTimings';
import { Callout, ContentWrapper, CtaRow, Faq, Intro, RelatedLinks, Section } from '@/components/Shared/SeoContent/SeoContent';
import hero from '@/assets/images/shared/DSC_6516.jpg';
import { NAP, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Prayer Times Barrie | Daily Salah, Iqamah & Jummah at Barrie Mosque, 155 Ferris Lane, Barrie Ontario',
  description: 'Prayer times for Barrie, Ontario: today\'s daily prayer and iqamah times, Jummah and Eid prayer information at Barrie Mosque, 155 Ferris Lane.',
  path: '/prayer-times/',
});

const faqs = [
  { q: 'Where can I pray in Barrie?', a: `Barrie Mosque welcomes worshippers for the daily prayers at ${NAP.street}, ${NAP.city}, ${NAP.region} ${NAP.postalCode}.` },
  { q: 'What time is Jummah at Barrie Mosque?', a: 'Barrie Mosque holds two Jummah prayers every Friday. Please see the live timetable on this page for the current times.' },
  { q: 'What is the difference between adhan and iqamah?', a: 'The adhan is the call to prayer announcing that the prayer time has begun. The iqamah is the second call, given just before the congregational prayer starts.' },
  { q: 'When is the Eid prayer?', a: 'Eid prayer times are announced by the mosque before each Eid. Check the live timetable, the Masjid App or contact the mosque.' },
  { q: 'Is there an app for prayer times?', a: 'Yes. The Masjid App shows prayer and iqamah times, events and donations for Barrie Mosque.' },
];

export default function PrayerTimesPage() {
  return (
    <main>
      <Slide src={hero} heading="Prayer Times in Barrie" subheading="Daily prayer, iqamah and Jummah at Barrie Mosque" />
      <ContentWrapper>
        <Intro>
          Find today&apos;s prayer and iqamah times for Barrie, Ontario. The timetable below is live and updated by the mosque.
        </Intro>
      </ContentWrapper>
      <HomeTitle text="Today's prayer and iqamah times" />
      <NamazTimings />
      <ContentWrapper>
        <CtaRow links={[
          { href: '/masjid-app/', label: 'Get the Masjid App' },
          { href: '/contact/', label: 'Contact the mosque' },
        ]} />
        <Section title="The five daily prayers">
          <p>Muslims pray five times a day: Fajr (dawn), Dhuhr (midday), Asr (afternoon), Maghrib (sunset) and Isha (night). Times change through the year, so please use the live timetable above.</p>
        </Section>
        <Section title="Jummah">
          <p>Barrie Mosque holds two Jummah prayers every Friday. See the live timetable for the current times.</p>
        </Section>
        <Section title="Eid prayers">
          <p>Eid prayer details are announced by the mosque. Before Eid al-Fitr, remember <Link href="/zakat-al-fitr/">Zakat al-Fitr</Link>.</p>
        </Section>
        <Section title="Visiting">
          <p>Everyone is welcome. Find us at {NAP.street}, {NAP.city}, {NAP.region} {NAP.postalCode}, or call <a href="tel:+17057264594">{NAP.phone}</a>.</p>
        </Section>
        <Callout>You can also give <Link href="/donate/">Zakat and Sadaqah</Link> to support the mosque.</Callout>
        <Faq faqs={faqs} />
        <RelatedLinks links={[
          { href: '/masjid-app/', label: 'The Masjid App' },
          { href: '/donate/', label: 'Donate' },
          { href: '/zakat-al-fitr/', label: 'Zakat al-Fitr' },
          { href: '/contact/', label: 'Contact us' },
        ]} />
      </ContentWrapper>
    </main>
  );
}
