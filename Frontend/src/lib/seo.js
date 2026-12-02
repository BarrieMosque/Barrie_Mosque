export const SITE_URL = 'https://www.barriemosque.ca';
export const SITE_NAME = 'Barrie Mosque';
export const DONATE_URL = 'https://donorchoice.ca/barriemosque';

export const NAP = {
  name: 'Barrie Mosque',
  legalName: 'Noor-Ul-Islam Ontario Corp.',
  street: '155 Ferris Lane',
  city: 'Barrie',
  region: 'ON',
  postalCode: 'L4M 1Z3',
  country: 'CA',
  phone: '(705) 726-4594',
  phoneIntl: '+17057264594',
  email: 'barriemosque@gmail.com',
  charityNumber: '119058576RR0001',
  lat: 44.4086368,
  lng: -79.6893191,
};

export const SOCIAL_LINKS = [
  'https://www.facebook.com/BarrieMosque',
  'https://www.instagram.com/barriemosque/',
  'https://themasjidapp.org/barrie',
];

export function pageMetadata({ title, description, path, noIndex = false }) {
  const url = SITE_URL + path;
  const metadata = {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_CA',
      type: 'website',
    },
  };
  if (noIndex) {
    metadata.robots = { index: false, follow: false };
  }
  return metadata;
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['Mosque', 'NGO'],
  '@id': `${SITE_URL}/#organization`,
  name: NAP.name,
  alternateName: ['Noor-Ul-Islam Ontario', 'Barrie Masjid', NAP.legalName],
  url: SITE_URL + '/',
  logo: `${SITE_URL}/logo.png`,
  telephone: NAP.phoneIntl,
  email: NAP.email,
  taxID: NAP.charityNumber,
  nonprofitStatus: 'Registered Charity (Canada Revenue Agency)',
  address: {
    '@type': 'PostalAddress',
    streetAddress: NAP.street,
    addressLocality: NAP.city,
    addressRegion: NAP.region,
    postalCode: NAP.postalCode,
    addressCountry: NAP.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: NAP.lat,
    longitude: NAP.lng,
  },
  areaServed: ['Barrie', 'Simcoe County', 'Innisfil', 'Orillia', 'Midland', 'Newmarket', 'Muskoka'].map(
    (name) => ({ '@type': 'AdministrativeArea', name })
  ),
  sameAs: SOCIAL_LINKS,
};
