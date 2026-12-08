// Canonical site details used by metadata, JSON-LD, the sitemap and the feed.
export const SITE_URL = 'https://natesh.online';
export const SITE_NAME = 'Natesh';
export const SITE_TITLE = 'Natesh L | Freelance React, Next.js & Full-Stack Developer';
export const SITE_TAGLINE =
  'High-converting websites, scalable web apps & SEO for global businesses';
export const SITE_DESCRIPTION =
  'Freelance Full-Stack Developer & UI/UX Designer building high-converting websites, scalable web apps and e-commerce stores for US, UK and GCC clients. Fixed pricing $50–$2,000+.';

// Keyword-focused copy for the home page only. The site-wide SITE_TITLE stays
// brand-led so JSON-LD and share cards keep a consistent name.
export const HOME_TITLE = 'Natesh L | Freelance React, Next.js & Full-Stack Developer';

export const HOME_DESCRIPTION =
  'Freelance Full-Stack Developer & UI/UX Designer. React, Next.js, MERN, Shopify. Fixed pricing $50–$2,000+. Serving US, UK, and GCC timezones today.';

export const HOME_KEYWORDS = [
  'hire natesh l',
  'freelance react developer',
  'freelance next.js developer',
  'freelance full-stack developer',
  'mvp development',
  'shopify store developer',
  'api integration',
  'technical seo',
  'core web vitals',
  'ui ux designer',
  'full-stack development',
  'custom shopify store',
  'remote developer',
];

export const absoluteUrl = (path = '/') => new URL(path, SITE_URL).toString();

// JSON.stringify can contain "</script>" inside frontmatter text. Escaping "<"
// keeps the inline JSON-LD script safe without changing the parsed data.
export const jsonLdString = (value) => JSON.stringify(value).replace(/</g, '\\u003c');
