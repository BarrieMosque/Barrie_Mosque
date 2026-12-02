import Link from 'next/link';
import Slide from '@/components/Home/HomeSlide';
import HomeTitle from '@/components/Home/HomeTitle';
import DonationsFrame from '@/components/Shared/DonationsFrame';
import { Callout, ContactLine, ContentWrapper, CtaRow, Faq, Intro, RelatedLinks, Section } from '@/components/Shared/SeoContent/SeoContent';
import hero from '@/assets/images/shared/service1.jpg';
import { DONATE_URL, NAP, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Donate to Barrie Mosque | Zakat, Sadaqah, Zakat al-Fitr & General Donations | Registered Charity in Barrie, Ontario',
  description: 'Donate to Barrie Mosque in Barrie, Ontario: Zakat, Sadaqah, Zakat al-Fitr and general donations to a CRA-registered charity (119058576RR0001).',
  path: '/donate/',
});

const faqs = [
  { q: 'How do I donate to Barrie Mosque?', a: 'You can give online through our DonorChoice page, through the Masjid App donations page on this site, or in person at the mosque at 155 Ferris Lane, Barrie.' },
  { q: 'Is Barrie Mosque a registered charity?', a: `Yes. Barrie Mosque (${NAP.legalName}) is a charity registered with the Canada Revenue Agency, charity number ${NAP.charityNumber}.` },
  { q: 'Can I get a tax receipt?', a: 'DonorChoice has a Tax Receipts section for donors. Please confirm the details of your receipt with the mosque office if you have questions.' },
  { q: 'How do I pay my Zakat to Barrie Mosque?', a: 'Open our DonorChoice page and choose the Zakat campaign so your gift is recorded as Zakat. See our Zakat page for more guidance.' },
  { q: 'What is the difference between Zakat and Sadaqah?', a: 'Zakat is the obligatory annual charity for Muslims whose wealth reaches the nisab. Sadaqah is voluntary giving that can be made at any time and in any amount.' },
  { q: 'Can I give to a specific project?', a: 'Yes. Our campaigns include the Barrie South / Innisfil future masjid initiative and the 2026 Wudu and washroom project, as well as Sadaqah, Zakat and general donations.' },
];

export default function DonatePage() {
  return (
    <main>
      <Slide src={hero} heading="Donate to Barrie Mosque" subheading="Zakat, Sadaqah and general donations" />
      <ContentWrapper>
        <Intro>
          Your giving sustains daily prayers, Jummah, the Sunday school, Janazah support and community programs at Barrie Mosque. Give Zakat, Sadaqah or a general donation securely online.
        </Intro>
        <CtaRow links={[
          { href: DONATE_URL, label: 'Donate on DonorChoice', external: true },
          { href: '/zakat/', label: 'Pay Zakat' },
          { href: '/sadaqah/', label: 'Give Sadaqah' },
        ]} />
        <Section title="Ways to give">
          <ul>
            <li><b>Zakat:</b> your obligatory annual charity. <Link href="/zakat/">Learn more about Zakat</Link>.</li>
            <li><b>Sadaqah:</b> voluntary charity at any time. <Link href="/sadaqah/">Learn more about Sadaqah</Link>.</li>
            <li><b>Zakat al-Fitr:</b> given before the Eid al-Fitr prayer. <Link href="/zakat-al-fitr/">Learn more about Zakat al-Fitr</Link>.</li>
            <li><b>General donation:</b> supports the day-to-day running of the mosque.</li>
            <li><b>Building projects (Sadaqah Jariyah):</b> the Barrie South / Innisfil future masjid initiative and the 2026 Wudu and washroom project.</li>
          </ul>
        </Section>
        <Callout>
          Barrie Mosque is a CRA-registered charity, number {NAP.charityNumber}. You can also give in person at the mosque.
        </Callout>
        <ContactLine />
      </ContentWrapper>
      <HomeTitle text="Donate through the Masjid App" />
      <DonationsFrame />
      <ContentWrapper>
        <Faq faqs={faqs} />
        <RelatedLinks links={[
          { href: '/zakat/', label: 'Zakat' },
          { href: '/sadaqah/', label: 'Sadaqah' },
          { href: '/zakat-al-fitr/', label: 'Zakat al-Fitr' },
          { href: '/prayer-times/', label: 'Prayer times' },
          { href: '/contact/', label: 'Contact us' },
        ]} />
      </ContentWrapper>
    </main>
  );
}
