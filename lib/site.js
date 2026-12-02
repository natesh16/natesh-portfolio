// Canonical site details used by metadata, JSON-LD, the sitemap and the feed.
export const SITE_URL = 'https://natesh.online';
export const SITE_NAME = 'Natesh';
export const SITE_TITLE =
  'Natesh — Full-Stack Developer, E-Commerce & SEO Consultant';
export const SITE_TAGLINE =
  'High-converting websites, scalable web apps & SEO for global businesses';
export const SITE_DESCRIPTION =
  'Full-stack developer building high-converting websites, scalable web apps, e-commerce stores and technical SEO for brands in the US, UK and Middle East.';

// Keyword-focused copy for the home page only. The site-wide SITE_TITLE stays
// brand-led so JSON-LD and share cards keep a consistent name.
export const HOME_TITLE =
  'Hire a React Developer | Freelance Full-Stack & Shopify Expert';

export const HOME_DESCRIPTION =
  'Hire a freelance React developer for custom Shopify stores, API integration, MVP development and slow-website fixes. Full-stack, remote, hourly or fixed price.';

export const HOME_KEYWORDS = [
  'hire react developer',
  'freelance react developer',
  'freelance developer',
  'freelancer',
  'freelancer for hire',
  'fix slow website',
  'website speed optimization',
  'custom shopify store',
  'shopify developer',
  'shopify development',
  'api integration',
  'mvp development',
  'full-stack development',
  'frontend development',
  'backend development',
  'mobile development',
  'responsive website design',
  'remote developer',
  'contract developer',
  'hourly developer',
  'fixed price web development',
  'rapid prototype',
  'node.js developer',
];

export const absoluteUrl = (path = '/') => new URL(path, SITE_URL).toString();

// JSON.stringify can contain "</script>" inside frontmatter text. Escaping "<"
// keeps the inline JSON-LD script safe without changing the parsed data.
export const jsonLdString = (value) => JSON.stringify(value).replace(/</g, '\\u003c');
