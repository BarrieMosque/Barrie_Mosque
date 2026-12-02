import Slide from '@/components/Home/HomeSlide';
import { Callout, ContentWrapper, CtaRow, Faq, Intro, RelatedLinks, Section } from '@/components/Shared/SeoContent/SeoContent';
import ZakatCalculator from '@/components/Shared/SeoContent/ZakatCalculator';
import hero from '@/assets/images/shared/about1.jpg';
import { DONATE_URL, NAP, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Zakat Barrie | Pay Zakat & Use the Zakat Calculator | Barrie Mosque, Barrie Ontario',
  description: 'Understand Zakat, calculate what you owe with our Zakat calculator, and pay your Zakat to Barrie Mosque, a registered charity in Barrie, Ontario.',
  path: '/zakat/',
});

const faqs = [
  { q: 'What is Zakat?', a: 'Zakat is the third pillar of Islam: an obligatory annual charity, usually 2.5% of qualifying wealth, given to those entitled to receive it.' },
  { q: 'Who has to pay Zakat?', a: 'An adult, sane Muslim whose wealth is at or above the nisab and has been held for one lunar year.' },
  { q: 'What wealth is zakatable?', a: 'Cash and bank balances, gold and silver, shares and investments, business stock and money owed to you. Your home, car and personal belongings are not included, and debts that are due now are subtracted.' },
  { q: 'What is the nisab?', a: 'The nisab is the minimum amount of wealth before Zakat is due. It is commonly given as the value of 87.48 g of gold or 612.36 g of silver. Please confirm the figure for today with your imam.' },
  { q: 'Who can receive Zakat?', a: 'The Quran (At-Tawbah 9:60) names eight categories: the poor, the needy, those employed to collect Zakat, those whose hearts are to be reconciled, freeing captives, those in debt, in the cause of Allah, and the wayfarer.' },
  { q: 'How do I pay Zakat to Barrie Mosque?', a: 'Go to our DonorChoice page and choose the Zakat campaign. Your receipt will be available in your DonorChoice account.' },
  { q: 'What if my situation is complex, such as pensions or RRSPs?', a: `Please contact the imam through the mosque at ${NAP.phone} for guidance on your situation.` },
];

export default function ZakatPage() {
  return (
    <main>
      <Slide src={hero} heading="Zakat" subheading="Calculate and pay your Zakat in Barrie, Ontario" />
      <ContentWrapper>
        <Intro>
          Zakat purifies wealth and supports those in need. Use this page to understand who must pay, calculate your Zakat and give it through Barrie Mosque.
        </Intro>
        <CtaRow links={[
          { href: DONATE_URL, label: 'Pay Zakat on DonorChoice', external: true },
          { href: '/donate/', label: 'Other ways to give' },
        ]} />
        <Section title="Who must pay Zakat">
          <p>Zakat is due from an adult, sane Muslim whose wealth is at or above the nisab and has been held for one lunar year.</p>
        </Section>
        <Section title="What wealth counts">
          <ul>
            <li>Cash and bank balances</li>
            <li>Gold and silver</li>
            <li>Shares and investments</li>
            <li>Business stock and money owed to you</li>
          </ul>
          <p>Your home, car and personal belongings are excluded. Debts that are due now are subtracted.</p>
        </Section>
        <Section title="Zakat calculator">
          <p>Enter today&apos;s nisab value in CAD, then your wealth. The calculator works out 2.5% of your net wealth if it is at or above the nisab.</p>
          <ZakatCalculator />
          <Callout>
            The nisab is commonly given as 87.48 g of gold or 612.36 g of silver. For complex cases such as pensions and RRSPs, please ask the imam.
          </Callout>
        </Section>
        <Section title="How to pay Zakat in Barrie">
          <p>Give online through our <a href={DONATE_URL} target="_blank" rel="noopener noreferrer">DonorChoice page</a> and choose the Zakat campaign. Your receipt is kept in your DonorChoice account.</p>
        </Section>
        <Callout>
          &ldquo;Establish prayer and give Zakat. Whatever good you send ahead for yourselves, you will find it with Allah.&rdquo; (Quran 2:110)
        </Callout>
        <Faq faqs={faqs} />
        <RelatedLinks links={[
          { href: '/donate/', label: 'Donate' },
          { href: '/sadaqah/', label: 'Sadaqah' },
          { href: '/zakat-al-fitr/', label: 'Zakat al-Fitr' },
          { href: '/contact/', label: 'Contact us' },
        ]} />
      </ContentWrapper>
    </main>
  );
}
