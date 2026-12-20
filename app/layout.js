import { Inter, DM_Mono } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import { profile } from '../data/portfolio';
import { pricing, services, featuredProjects } from '../data/consulting';
import {
  SITE_DESCRIPTION,
  SITE_TAGLINE,
  SITE_TITLE,
  SITE_URL,
  absoluteUrl,
  jsonLdString,
} from '../lib/site';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Effects from '../components/Effects';
import BackgroundFX from '../components/BackgroundFX';
import LineAccents from '../components/LineAccents';
import Particles from '../components/Particles';
import CosmicCursor from '../components/CosmicCursor';
import CopyGuard from '../components/CopyGuard';
import SoundFX from '../components/SoundFX';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

const description = SITE_DESCRIPTION;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE },
  description,
  applicationName: 'Natesh — Full-Stack Development & SEO',
  keywords: [
    'hire full stack developer',
    'freelance web developer',
    'MERN stack developer',
    'React.js developer',
    'Next.js developer',
    'e-commerce website development',
    'Stripe payment integration',
    'UI UX designer',
    'technical SEO consultant',
    'Core Web Vitals optimization',
    'web app development for startups',
    'US UK Middle East web developer',
  ],
  authors: [{ name: 'Natesh', url: SITE_URL }],
  creator: 'Natesh',
  publisher: 'Natesh',
  category: 'technology',
  alternates: {
    canonical: SITE_URL,
    types: { 'application/rss+xml': '/feed.xml' },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    title: SITE_TITLE,
    description,
    url: SITE_URL,
    siteName: 'Natesh — Full-Stack Development & SEO',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || '',
  },
};

export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#0b0d12' };

const expertise = [
  'Full-stack web development',
  'MERN stack',
  'React.js',
  'Next.js',
  'Node.js',
  'E-commerce development',
  'Shopify store development',
  'API integration',
  'MVP development',
  'Stripe and PayPal integration',
  'UI/UX design',
  'Technical SEO',
  'Core Web Vitals optimization',
  'Website performance optimization',
  'Responsive web design',
  'Amazon Web Services',
  'CI/CD automation',
];

const projectEntries = featuredProjects.map((project) => ({
  '@type': 'SoftwareApplication',
  name: project.title,
  description: project.summary,
  url: project.liveUrl || SITE_URL,
  codeRepository: project.repoUrl,
  operatingSystem: 'Web',
  availableOnTheWeb: {
    '@type': 'WebApplication',
    url: project.liveUrl || SITE_URL,
  },
  keywords: project.stack.join(', '),
}));

const faqEntries = [
  {
    '@type': 'Question',
    name: 'How much does it cost to hire Natesh L for a React or Next.js project?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Fixed pricing ranges from $50 for landing pages to $2,000+ for full-scale SaaS platforms. Starter tier ($50–$250), Growth tier ($350–$950), and Scale tier ($1,200–$2,000+).',
    },
  },
  {
    '@type': 'Question',
    name: 'What is the typical turnaround time for a landing page, Shopify store, or SaaS MVP?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Landing pages take 2–5 days, Shopify stores 1–2 weeks, and SaaS MVPs 2–4 weeks, depending on scope and feature requirements.',
    },
  },
  {
    '@type': 'Question',
    name: 'Do clients receive full source code and account ownership?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'Yes. All clients receive full source code, Git repository access, and complete ownership of deployed accounts (Stripe, PayPal, AWS, Vercel) upon final payment.',
    },
  },
  {
    '@type': 'Question',
    name: 'Which time zones and payment methods (Stripe, PayPal, Payoneer) are supported?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'I support US, UK, and GCC timezones. Payments are accepted via Stripe, PayPal, Payoneer, and bank transfers — all in USD with milestone-based billing.',
    },
  },
  {
    '@type': 'Question',
    name: 'How do you fix slow websites and Core Web Vitals issues?',
    acceptedAnswer: {
      '@type': 'Answer',
      text: 'I audit Core Web Vitals against real field data, then optimize render-blocking scripts, modern image formats (WebP/AVIF), implement edge caching, and improve layout stability to meet Google\'s performance thresholds.',
    },
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_TITLE,
      description,
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#business` },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#business`,
      name: SITE_TITLE,
      alternateName: 'Natesh',
      url: SITE_URL,
      image: absoluteUrl('/opengraph-image'),
      description,
      slogan: SITE_TAGLINE,
      serviceType: [
        'Freelance React development',
        'Custom Shopify store development',
        'API integration',
        'MVP development',
        'Website speed and Core Web Vitals optimization',
        'Full-stack web application development',
        'Responsive website design',
      ],
      email: profile.email,
      priceRange: '$50 - $2,000+',
      currenciesAccepted: 'USD, GBP, EUR, AED, INR',
      paymentAccepted: 'Stripe, PayPal, Payoneer, Bank transfer',
      areaServed: [
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'United Kingdom' },
        { '@type': 'Country', name: 'United Arab Emirates' },
        { '@type': 'Country', name: 'Saudi Arabia' },
        { '@type': 'Country', name: 'Qatar' },
        { '@type': 'Country', name: 'Kuwait' },
        { '@type': 'Country', name: 'India' },
      ],
      founder: { '@id': `${SITE_URL}/#person` },
      sameAs: [profile.linkedin, profile.github],
      knowsAbout: expertise,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Web development, e-commerce and SEO services',
        itemListElement: [
          ...services.map((service) => ({
            '@type': 'Offer',
            name: service.title,
            description: service.summary,
            url: `${SITE_URL}/#services`,
            availability: 'https://schema.org/InStock',
            itemOffered: {
              '@type': 'Service',
              name: service.title,
              description: service.summary,
            },
          })),
          ...pricing.map((tier) => ({
            '@type': 'Offer',
            name: `${tier.name} package`,
            description: tier.tagline,
            url: `${SITE_URL}/#pricing`,
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: 'USD',
              minPrice: tier.priceFrom,
              ...(tier.priceTo ? { maxPrice: tier.priceTo } : {}),
            },
          })),
        ],
      },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: profile.name,
      alternateName: 'Natesh Lakshmanan',
      jobTitle: profile.title,
      url: SITE_URL,
      email: profile.email,
      description,
      worksFor: { '@id': `${SITE_URL}/#business` },
      sameAs: [profile.linkedin, profile.github],
      knowsAbout: expertise,
      areaServed: ['US', 'UK', 'UAE', 'Global'],
    },
    ...projectEntries,
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: faqEntries,
    },
  ],
};

// Runs before first paint so reveal animations never flash visible content
// and the saved cosmic color theme applies immediately on load.
const animGate =
  "if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window)document.documentElement.classList.add('anim');try{var t=localStorage.getItem('natesh-theme');if(t==='aurora'||t==='nebula'||t==='supernova'||t==='arctic')document.documentElement.dataset.theme=t;}catch(e){}";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: animGate }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
        />
        <a className="skip" href="#main">Skip to content</a>
        <div id="bar" aria-hidden="true" />
        <BackgroundFX />
        <LineAccents />
        <div className="surface" aria-hidden="true" />
        <div className="surface-grain" aria-hidden="true" />
        <Particles className="fx-particles" />
        <CosmicCursor />
        <CopyGuard />
        <Navbar />
        {children}
        <Footer />
        <Effects />
        <SoundFX />
        <Analytics />
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MPV93GTS"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
      </body>
    </html>
  );
}
