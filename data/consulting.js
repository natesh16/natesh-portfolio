// Commercial content for the service-based (freelance / consulting) website.
// Commercial content for the service-based (freelance / consulting) website.

export const hero = {
  availability: 'Available for new projects',
  headline: 'React developer for',
  // Cycled through by the hero typewriter. Keep each phrase short enough to
  // stay on two lines at the largest heading size, or the H1 gets very tall.
  typed: [
    'high-converting websites.',
    'scalable React web apps.',
    'custom Shopify stores.',
    'API integrations that scale.',
    'MVPs shipped in weeks.',
    'Core Web Vitals that pass.',
  ],
  subheadline:
    "I'm Natesh — a freelance full-stack developer and UI/UX designer helping startups, e-commerce brands and growing businesses turn traffic into revenue. From MERN applications and API integration to technical SEO, every decision is made to move a business metric.",
  primaryCta: 'Start a project',
  secondaryCta: 'View pricing',
  callCta: 'or book a free 20-minute call',
  proof: ['MERN & Next.js', 'Stripe & PayPal', 'Core Web Vitals', 'US · UK · GCC hours'],
};

export const services = [
  {
    id: 'full-stack',
    icon: 'code',
    title: 'Full-Stack Web Development',
    summary:
      'Custom business platforms, SaaS products and internal tools built on a foundation that will not need a rewrite in 12 months.',
    deliverables: [
      'Custom web apps & SaaS platforms',
      'MERN / Next.js architecture',
      'APIs, authentication & dashboards',
      'AWS deployment and monitoring',
    ],
    outcome: 'Built for growth, not just launch.',
  },
  {
    id: 'ecommerce',
    icon: 'commerce',
    title: 'E-Commerce Solutions',
    summary:
      'End-to-end online stores that reduce friction from product discovery to a completed, securely processed order.',
    deliverables: [
      'Storefront design & development',
      'Stripe & PayPal integration',
      'Product, cart & checkout flows',
      'Conversion tracking & analytics',
    ],
    outcome: 'Fewer drop-offs. More completed orders.',
  },
  {
    id: 'ui-ux',
    icon: 'design',
    title: 'UI/UX Design',
    summary:
      'Interfaces that feel effortless — structured around the decisions your visitors actually need to make.',
    deliverables: [
      'Wireframes & user flows',
      'Interactive prototypes',
      'Design systems & component libraries',
      'Usability testing & iteration',
    ],
    outcome: 'Clarity that compounds into conversions.',
  },
  {
    id: 'seo',
    icon: 'seo',
    title: 'Technical SEO & Optimization',
    summary:
      'Fast, indexable, mobile-first sites engineered for visibility in US, UK and global search results.',
    deliverables: [
      'Core Web Vitals optimization',
      'Technical audits & fixes',
      'Structured data & metadata',
      'International SEO foundations',
    ],
    outcome: 'Higher rankings. Lower bounce.',
  },
];

export const pricing = [
  {
    id: 'basic',
    name: 'Starter',
    tagline: 'Fast fixes, landing pages and SEO foundations that get you live quickly.',
    price: '$50 – $250',
    priceFrom: 50,
    priceTo: 250,
    priceNote: 'One-time project fee',
    bestFor: 'Quick fixes, landing pages & SEO setup',
    popular: false,
    features: [
      'Bug fixes, UI polish or one-page landing site',
      'Mobile-first responsive layout',
      'On-page SEO, sitemap & OpenGraph setup',
      'Contact / lead capture form & email setup',
      'Google Analytics installed and verified',
      '2–5 day turnaround',
    ],
    cta: 'Start from $50',
  },
  {
    id: 'standard',
    name: 'Growth',
    tagline: 'A complete multi-page site engineered to convert visitors into leads.',
    price: '$350 – $950',
    priceFrom: 350,
    priceTo: 950,
    priceNote: 'One-time project fee',
    bestFor: 'Growing businesses & service brands',
    popular: true,
    features: [
      'Everything in Starter, plus:',
      'Multi-page custom website (up to 6 pages)',
      'UI/UX wireframe & interactive design',
      'Lead capture and CRM-ready forms',
      'Core Web Vitals performance tuning',
      'Technical SEO & structured data setup',
      '1–2 week delivery',
    ],
    cta: 'Choose Growth',
  },
  {
    id: 'premium',
    name: 'Scale',
    tagline: 'A full-stack product or store, built and deployed end to end.',
    price: '$1,200 – $2,000+',
    priceFrom: 1200,
    priceTo: null,
    priceNote: 'Scoped per project',
    bestFor: 'SaaS MVPs, marketplaces & full stores',
    popular: false,
    features: [
      'Everything in Growth, plus:',
      'Full-stack MERN / Next.js app or e-commerce store',
      'Custom features, auth & admin dashboards',
      'AWS deployment & CI/CD automation',
      'Advanced technical SEO & speed audit',
      'Stripe / PayPal payment integration',
      '30 days of post-launch support',
    ],
    cta: 'Scope a Scale build',
  },
];

export const pricingTrust = {
  note: 'Flexible milestone payments (25%–50% upfront). International payments accepted via Stripe, PayPal and Payoneer.',
  currency: 'All prices in USD ($50 – $2,000+). Scope and timeline confirmed in writing before work begins.',
  bookingLabel: 'Not sure which tier fits?',
  bookingCta: 'Book a free 20-minute call',
  // Replace with your Calendly (or Cal.com) link when it is ready.
  bookingUrl: '',
};

export const inquiry = {
  services: [
    'Full-Stack Web Development',
    'E-Commerce Solutions',
    'UI/UX Design',
    'Technical SEO & Optimization',
    'Not sure yet — need advice',
  ],
  budgets: [
    'Starter — $50 to $250',
    'Growth — $350 to $950',
    'Scale — $1,200 to $2,000+',
    'Ongoing retainer',
    'I need a recommendation',
  ],
};

export const featuredProjects = [
  {
    id: 'shopverse',
    badge: 'Live Production Demo',
    title: 'ShopVerse — Full-Stack E-Commerce Platform & Admin Suite',
    summary:
      'A complete end-to-end e-commerce platform built with Next.js 16, React 19, TypeScript, and Zustand—featuring a conversion-focused storefront, customer account & invoice portal, and a 9-module admin dashboard with Recharts analytics.',
    liveUrl: 'https://ecommerce-netnexis.vercel.app/',
    highlights: [
      'Storefront with search, product comparison, wishlist, coupons & cart',
      'Multi-step checkout, order tracking & printable customer invoices',
      '9-module Admin Suite: Recharts analytics, inventory, orders, coupons & CMS',
      'Validated with Zod + React Hook Form, Vitest unit tests & Playwright E2E',
    ],
    metrics: [
      { value: '30+', label: 'App Routes & Views' },
      { value: '14', label: 'Zustand State Stores' },
      { value: 'E2E', label: 'Vitest + Playwright QA' },
    ],
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'Zustand 5',
      'Recharts',
      'Zod',
      'Framer Motion',
      'Playwright',
      'Vitest',
    ],
    ctaLabel: 'Want a custom store like this?',
  },
  {
    id: 'marketlens',
    badge: 'Custom & Internal Use',
    title: 'MarketLens — Stock Market & Fundamental Research Platform',
    summary:
      'A full-stack financial research and market-monitoring platform built specifically for personal and custom internal use—combining live price charts, fundamental analysis, automated alerts, and a containerized MERN + Python analytics pipeline.',
    liveUrl: 'https://marketlenc.vercel.app/',
    highlights: [
      'Built for own & custom internal workflows—not an off-the-shelf template',
      'Interactive price charts, day-range indicators, stock search & fundamental research',
      'Real-time Server-Sent Events (SSE), alert engine & automated data cleaning',
      'Hardened Express API (Helmet, rate limiting, Zod) + Docker Compose deployment',
    ],
    metrics: [
      { value: 'SSE', label: 'Real-Time Event Stream' },
      { value: 'MERN', label: 'React + Express + MongoDB' },
      { value: 'Docker', label: 'Multi-Container Stack' },
    ],
    stack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Recharts',
      'Express',
      'MongoDB',
      'Zod',
      'Python',
      'Docker',
      'Vitest',
    ],
    ctaLabel: 'Need a custom internal tool like this?',
  },
  {
    id: 'jsr-travels',
    badge: 'Company Profile Website',
    title: 'JSR Travels — Corporate Mobility Company Profile Page',
    summary:
      'A multi-page company profile website built for JSR Travels Pvt. Ltd., showcasing their corporate employee transportation services, fleet categories, safety & tracking technology, sustainability initiatives, and direct client enquiry flows.',
    liveUrl: 'https://jsrtravels-dfderuskk-netnexis.vercel.app/',
    highlights: [
      'Multi-page company profile covering About, Services, Fleet, Safety Tech & Sustainability',
      'Interactive fleet showcase, client sector highlights & leadership overview',
      'Smooth motion & scroll experience powered by Framer Motion, GSAP & Lenis',
      'Built-in technical SEO with dynamic sitemap, robots.txt & structured metadata',
    ],
    metrics: [
      { value: '7+', label: 'Company Profile Pages' },
      { value: 'SEO', label: 'Sitemap + Metadata' },
      { value: '60fps', label: 'GSAP + Lenis Motion' },
    ],
    stack: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'Framer Motion',
      'GSAP',
      'Lenis',
    ],
    ctaLabel: 'Need a company profile website like this?',
  },
  {
    id: 'voiceover-studio',
    badge: 'AI Audio & SaaS Tool',
    title: 'Voiceover Studio — AI Text-to-Speech & Audio Generation Tool',
    summary:
      'A full-stack AI voiceover studio powered by the Google Gemini API—enabling creators and teams to generate natural, studio-grade narration with customizable voice profiles, emotion control, speaking pace (WPM), live waveform playback, and WAV export.',
    liveUrl: 'https://audio-gen-tool.vercel.app/',
    repoUrl: 'https://github.com/natesh16/Audio-gen-tool',
    highlights: [
      'Curated male & female voice catalog with detailed timbre, pitch & accent profiles',
      'Emotion variation, speaking speed (WPM) & script duration estimator controls',
      'Interactive StudioPlayer with live audio visualizer, take history & WAV download',
      'Express + TypeScript backend integrated with @google/genai and Docker support',
    ],
    metrics: [
      { value: 'Gemini', label: 'AI TTS Engine' },
      { value: 'WAV', label: 'Studio Audio Export' },
      { value: 'React 19', label: 'Vite + Express API' },
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS 4',
      'Express',
      'Google Gemini API',
      'Docker',
    ],
    ctaLabel: 'Want a custom AI tool like this?',
  },
  {
    id: 'team-task-management',
    badge: 'Multi-Tenant MERN SaaS',
    title: 'Team Task Management — Multi-Tenant Workspace & Operations Platform',
    summary:
      'A full-stack multi-tenant team productivity and operations SaaS built on the MERN stack—featuring Kanban boards, task & time tracking, workflow automations, audit logs, billing, webhooks, and a Super Admin governance portal.',
    highlights: [
      'Multi-tenant organization onboarding, role-based access & Super Admin governance',
      'Task management, Kanban boards, calendar, time tracking & team collaboration',
      'Workflow automations, webhooks, integrations, AI assistant & audit center',
      'Hardened Express API (JWT + HttpOnly cookies, Helmet), workers & Docker Compose',
    ],
    metrics: [
      { value: '21+', label: 'REST API Modules' },
      { value: 'MERN', label: 'Multi-Tenant SaaS' },
      { value: 'Docker', label: 'CI/CD + Workers' },
    ],
    stack: [
      'React 18',
      'Vite',
      'Node.js',
      'Express',
      'MongoDB',
      'JWT',
      'Docker',
      'GitHub Actions',
    ],
    ctaLabel: 'Need a multi-tenant SaaS like this?',
  },
];
