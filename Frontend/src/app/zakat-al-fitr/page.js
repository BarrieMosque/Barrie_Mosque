import Slide from '@/components/Home/HomeSlide';
import { Callout, ContentWrapper, CtaRow, Faq, Intro, RelatedLinks, Section } from '@/components/Shared/SeoContent/SeoContent';
import hero from '@/assets/images/shared/DSC_6516.jpg';
import { DONATE_URL, NAP, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Zakat al-Fitr Barrie | Fitrana Before Eid al-Fitr | Barrie Mosque, Barrie Ontario',
  description: 'Zakat al-Fitr (Fitrana) in Barrie, Ontario: who pays, when to pay before the Eid al-Fitr prayer, and how to give through Barrie Mosque.',
  path: '/zakat-al-fitr/',
});

const faqs = [
  { q: 'What is Zakat al-Fitr?', a: 'Zakat al-Fitr, also called Fitrana, is a charity given at the end of Ramadan to purify the fast and help those in need celebrate Eid.' },
  { q: 'Who pays Zakat al-Fitr?', a: 'It is paid on behalf of yourself and each of your dependants, including newborns.' },
  { q: 'When must it be paid?', a: 'Before the Eid al-Fitr prayer.' },
  { q: 'How much is Zakat al-Fitr?', a: `The amount is announced by the mosque each Ramadan. Call ${NAP.phone} to confirm the current amount.` },
  { q: 'How do I pay Zakat al-Fitr to Barrie Mosque?', a: 'Contact the mosque or give through our DonorChoice page. Please confirm the current process with the mosque each Ramadan.' },
];

export default function ZakatAlFitrPage() {
  return (
    <main>
      <Slide src={hero} heading="Zakat al-Fitr" subheading="Fitrana before the Eid al-Fitr prayer" />
      <ContentWrapper>
        <Intro>
          Zakat al-Fitr is due at the end of Ramadan and must be given before the Eid prayer. Barrie Mosque announces the amount each year.
        </Intro>
        <CtaRow links={[
          { href: DONATE_URL, label: 'Give on DonorChoice', external: true },
          { href: '/contact/', label: 'Contact the mosque' },
        ]} />
        <Section title="Who pays">
          <p>Zakat al-Fitr is paid for every dependant in your care, newborns included.</p>
        </Section>
        <Section title="Deadline">
          <p>It must be given before the Eid al-Fitr prayer.</p>
        </Section>
        <Section title="Amount">
          <Callout>The amount is announced by the mosque each Ramadan. Please call <a href="tel:+17057264594">{NAP.phone}</a> to confirm.</Callout>
        </Section>
        <Faq faqs={faqs} />
        <RelatedLinks links={[
          { href: '/zakat/', label: 'Zakat' },
          { href: '/sadaqah/', label: 'Sadaqah' },
          { href: '/donate/', label: 'Donate' },
          { href: '/prayer-times/', label: 'Prayer times' },
          // { href: '/ramadan-calendar-2026/', label: 'Ramadan calendar' },
        ]} />
      </ContentWrapper>
    </main>
  );
}
