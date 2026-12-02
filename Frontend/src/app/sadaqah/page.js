import Link from 'next/link';
import Slide from '@/components/Home/HomeSlide';
import { Callout, ContentWrapper, CtaRow, Faq, Intro, RelatedLinks, Section } from '@/components/Shared/SeoContent/SeoContent';
import hero from '@/assets/images/shared/CommunityandGrowth.jpg';
import { DONATE_URL, NAP, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Sadaqah Barrie | Give Sadaqah & Sadaqah Jariyah to Barrie Mosque, Barrie Ontario',
  description: 'Give Sadaqah to Barrie Mosque in Barrie, Ontario: support the mosque, youth programs, SONI and our future masjid and wudu projects. CRA-registered charity.',
  path: '/sadaqah/',
});

const faqs = [
  { q: 'What is Sadaqah?', a: 'Sadaqah is voluntary charity given for the sake of Allah, at any time and in any amount.' },
  { q: 'Where does my Sadaqah go?', a: 'Sadaqah supports general masjid needs, the Barrie Muslim Youth Program, SONI (Sisters of Noor Ul Islam), the Barrie South / Innisfil future masjid initiative and the 2026 Wudu and washroom project.' },
  { q: 'What is Sadaqah Jariyah?', a: 'Sadaqah Jariyah is ongoing charity whose benefit continues over time, such as contributing to a building project.' },
  { q: 'What is the difference between Sadaqah and Zakat?', a: 'Zakat is obligatory once your wealth reaches the nisab. Sadaqah is voluntary and can be given at any time.' },
  { q: 'How do I give Sadaqah to Barrie Mosque?', a: `Give online through DonorChoice and choose the Sadaqah campaign, through the Masjid App, or in person. Questions? Call ${NAP.phone}.` },
];

export default function SadaqahPage() {
  return (
    <main>
      <Slide src={hero} heading="Sadaqah" subheading="Voluntary charity for the Barrie Muslim community" />
      <ContentWrapper>
        <Intro>
          Sadaqah is charity from the heart. Your gift helps keep Barrie Mosque open for prayer, learning and community.
        </Intro>
        <CtaRow links={[
          { href: DONATE_URL, label: 'Give Sadaqah on DonorChoice', external: true },
          { href: '/donate/', label: 'All ways to give' },
        ]} />
        <Section title="Where your Sadaqah goes">
          <ul>
            <li>General support of the masjid</li>
            <li>The Barrie Muslim Youth Program</li>
            <li>SONI (Sisters of Noor Ul Islam)</li>
            <li>The Barrie South / Innisfil future masjid initiative</li>
            <li>The 2026 Wudu and washroom project</li>
          </ul>
        </Section>
        <Section title="Sadaqah Jariyah">
          <p>Gifts to building projects are Sadaqah Jariyah, ongoing charity whose reward continues as the project serves the community.</p>
        </Section>
        <Section title="Sadaqah and Zakat">
          <p>Zakat is an obligation on those whose wealth reaches the nisab; Sadaqah is voluntary. Read more on our <Link href="/zakat/">Zakat page</Link>.</p>
        </Section>
        <Callout>Barrie Mosque is a CRA-registered charity, number {NAP.charityNumber}.</Callout>
        <Faq faqs={faqs} />
        <RelatedLinks links={[
          { href: '/donate/', label: 'Donate' },
          { href: '/zakat/', label: 'Zakat' },
          { href: '/zakat-al-fitr/', label: 'Zakat al-Fitr' },
          { href: '/prayer-times/', label: 'Prayer times' },
        ]} />
      </ContentWrapper>
    </main>
  );
}
