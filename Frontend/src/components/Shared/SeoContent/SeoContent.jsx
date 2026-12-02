import Link from 'next/link';
import { faqSchema, NAP } from '@/lib/seo';
import styles from './seoContent.module.scss';

export const ContentWrapper = ({ children }) => <div className={styles.wrapper}>{children}</div>;

export const Intro = ({ children }) => <p className={styles.intro}>{children}</p>;

export const Section = ({ title, children }) => (
  <section>
    <h2>{title}</h2>
    {children}
  </section>
);

export const Callout = ({ children }) => <div className={styles.callout}>{children}</div>;

export const CtaRow = ({ links }) => (
  <div className={styles.ctaRow}>
    {links.map(({ href, label, external }) =>
      external ? (
        <a key={href} className={styles.cta} href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      ) : (
        <Link key={href} className={styles.cta} href={href}>
          {label}
        </Link>
      )
    )}
  </div>
);

export const JsonLd = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
);

export const Faq = ({ faqs }) => (
  <section className={styles.faq}>
    <h2>Frequently asked questions</h2>
    {faqs.map(({ q, a }) => (
      <details key={q}>
        <summary>
          <h3>{q}</h3>
        </summary>
        <p>{a}</p>
      </details>
    ))}
    <JsonLd data={faqSchema(faqs)} />
  </section>
);

export const ContactLine = () => (
  <p>
    {NAP.name}, {NAP.street}, {NAP.city}, {NAP.region} {NAP.postalCode} ·{' '}
    <a href={`tel:${NAP.phoneIntl}`}>{NAP.phone}</a> ·{' '}
    <a href={`mailto:${NAP.email}`}>{NAP.email}</a>
  </p>
);

export const RelatedLinks = ({ links }) => (
  <nav className={styles.related} aria-label="Related pages">
    <h2>Related pages</h2>
    <ul>
      {links.map(({ href, label }) => (
        <li key={href}>
          <Link href={href}>{label}</Link>
        </li>
      ))}
    </ul>
  </nav>
);
