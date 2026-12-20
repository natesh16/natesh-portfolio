'use client';

export default function Faq() {
  const faqs = [
    {
      question: 'How much does it cost to hire Natesh L for a React or Next.js project?',
      answer:
        'Fixed pricing ranges from $50 for landing pages to $2,000+ for full-scale SaaS platforms. Starter tier ($50–$250), Growth tier ($350–$950), and Scale tier ($1,200–$2,000+).',
    },
    {
      question: 'What is the typical turnaround time for a landing page, Shopify store, or SaaS MVP?',
      answer:
        'Landing pages take 2–5 days, Shopify stores 1–2 weeks, and SaaS MVPs 2–4 weeks, depending on scope and feature requirements.',
    },
    {
      question: 'Do clients receive full source code and account ownership?',
      answer:
        'Yes. All clients receive full source code, Git repository access, and complete ownership of deployed accounts (Stripe, PayPal, AWS, Vercel) upon final payment.',
    },
    {
      question: 'Which time zones and payment methods (Stripe, PayPal, Payoneer) are supported?',
      answer:
        'I support US, UK, and GCC timezones. Payments are accepted via Stripe, PayPal, Payoneer, and bank transfers — all in USD with milestone-based billing.',
    },
    {
      question: 'How do you fix slow websites and Core Web Vitals issues?',
      answer:
        'I audit Core Web Vitals against real field data, then optimize render-blocking scripts, modern image formats (WebP/AVIF), implement edge caching, and improve layout stability to meet Google\'s performance thresholds.',
    },
    {
      question: 'Do you provide 30-day post-launch support after project completion?',
      answer:
        'Yes. The Scale tier includes 30 days of post-launch support for bug fixes and performance monitoring. Lower tiers can add support on a retainer basis.',
    },
    {
      question: 'Can you help migrate an existing website to Next.js or Shopify?',
      answer:
        'Yes. I handle full website migrations, including data preservation, SEO redirect mapping, and performance optimization for the new platform.',
    },
  ];

  return (
    <section id="faq" className="bg-alabaster py-24 sm:py-28">
      <div className="in">
        <div className="w-full">
          <span className="kicker text-emerald-700">FAQ</span>
          <h2 className="mb-0 text-[clamp(2rem,4.2vw,3.05rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 mb-0 max-w-2xl text-[16.5px] leading-[1.7] text-muted">
            Clear answers on pricing, turnaround, code ownership, and technical support.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="faq-item group rounded-2xl border border-solid border-line bg-white p-6 shadow-[0_12px_28px_-20px_rgba(11,13,18,0.12)] transition duration-200 hover:border-emerald-600/60"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[16.5px] font-semibold leading-snug text-ink focus-visible:outline-none">
                  <span>{faq.question}</span>
                  <span
                    className="faq-plus mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-solid border-line bg-[var(--accent-soft-bg)] font-mono text-[14px] text-emerald-700 transition duration-200"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3.5 mb-0 border-t border-solid border-line/70 pt-3.5 text-[15px] leading-relaxed text-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}