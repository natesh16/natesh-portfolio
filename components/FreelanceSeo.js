import Button from './ui/Button';

// Long-form, keyword-focused section for the home page. It sits between the
// service cards and the portfolio so visitors get the short pitch first.
const blocks = [
  {
    title: 'Hire a React developer for frontend development that stays fast',
    body: 'React and Next.js interfaces that feel instant — dashboards, storefronts and internal tools. Responsive website layouts, accessible components and Core Web Vitals budgets. Already have a frontend? Hire me as a contract developer to ship features without a rewrite.',
  },
  {
    title: 'Backend development, API integration and data that stays in sync',
    body: 'Authentication, a database, payments and an API other systems trust. Node.js and Express services, MongoDB or Postgres, and documented API integration with Stripe, Shopify and CRMs. Webhooks get retries, secrets stay server-side, and mobile development builds against the same contract.',
  },
  {
    title: 'Fix a slow website before it costs you conversions',
    body: 'Slow websites are usually oversized images, render-blocking scripts and layout shift. I audit Core Web Vitals against real field data, fix the causes — modern formats, bundle splitting, edge caching — and report before-and-after numbers.',
  },
  {
    title: 'Custom Shopify stores, MVP development and rapid prototypes',
    body: 'Custom Shopify stores with tailored collections, checkout and metafields. For new ideas, MVP development starts with a rapid prototype in days, not quarters, so the expensive build only covers features people actually use.',
  },
];

const engagements = [
  'Landing pages and marketing sites',
  'React and Next.js web apps',
  'Shopify storefronts and migrations',
  'API integration and webhooks',
  'Speed audits and CWV fixes',
  'MVPs and rapid prototypes',
];

export default function FreelanceSeo() {
  return (
    <section id="freelance" className="bg-white py-24 sm:py-28" aria-labelledby="freelance-title">
      <div className="in">
        <div className="w-full">
          <span className="kicker text-emerald-700">Freelance services</span>
          <h2
            id="freelance-title"
            className="mb-0 text-[clamp(2rem,4.2vw,3.05rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink"
          >
            Hire one freelance React developer for the whole build.
          </h2>
          <p className="mt-5 mb-0 text-[17px] leading-[1.7] text-muted">
            One freelancer instead of a hand-off chain: a full-stack partner who scopes, designs,
            builds and ships, then hands over code your team can run. Remote, documented and priced
            before work starts — from a single page fix to a months-long SaaS build.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {blocks.map((block) => (
            <div
              key={block.title}
              className="rounded-2xl border border-solid border-line bg-alabaster/70 p-6 transition duration-300 hover:border-emerald-600/60 sm:p-7"
            >
              <h3 className="mb-2.5 text-[19px] font-semibold leading-snug tracking-[-0.015em] text-ink">
                {block.title}
              </h3>
              <p className="mb-0 text-[15.5px] leading-[1.7] text-muted">{block.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-solid border-line bg-alabaster p-7 sm:p-9 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10">
          <div>
            <h3 className="mb-2.5 text-[19px] font-semibold leading-snug tracking-[-0.015em] text-ink">
              Flexible contracts: hourly, fixed-price or a retainer.
            </h3>
            <p className="mb-0 text-[15.5px] leading-[1.7] text-muted">
              Written scope, a fixed quote or an hourly rate, and a delivery date. Hire me as a
              remote developer for a defined build, keep a contract developer on retainer, or book
              one week to unblock your team. Milestone payments; the code and accounts are yours.
            </p>
          </div>

          <div className="mt-7 lg:mt-0">
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {engagements.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[14px] leading-snug text-ink/80"
                >
                  <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-600" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#contact">Start a project</Button>
              <Button href="#pricing" variant="outline">
                See pricing
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
