import Hero from '../components/Hero';
import Services from '../components/Services';
import FreelanceSeo from '../components/FreelanceSeo';
import FeaturedWork from '../components/FeaturedWork';
import Pricing from '../components/Pricing';
import ClientDetails from '../components/ClientDetails';
import Faq from '../components/Faq';
import Contact from '../components/Contact';
import {
  HOME_DESCRIPTION,
  HOME_KEYWORDS,
  HOME_TITLE,
  SITE_URL,
  absoluteUrl,
  jsonLdString,
} from '../lib/site';

export const metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  keywords: HOME_KEYWORDS,
  alternates: {
    canonical: SITE_URL,
    types: { 'application/rss+xml': '/feed.xml' },
  },
  authors: [{ name: 'Natesh', url: SITE_URL }],
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Natesh — Full-Stack Development & SEO',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

// Page-level structured data. The site-wide ProfessionalService and Person
// nodes live in the root layout, so these only reference their @ids.
const homeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: HOME_TITLE,
  description: HOME_DESCRIPTION,
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': `${SITE_URL}/#business` },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: absoluteUrl('/opengraph-image'),
    width: 1200,
    height: 630,
  },
  inLanguage: 'en',
};

export default function Home() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(homeJsonLd) }}
      />
      <Hero />
      <Services />
      <FreelanceSeo />
      <FeaturedWork />
      <Pricing />
      <ClientDetails />
      <Faq />
      <Contact />
    </main>
  );
}
