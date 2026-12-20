import BlogList from '../../components/BlogList';
import { getPosts, formatDate } from '../../lib/blog';

const description = 'Practical guides on full-stack development, Node.js and Express.js APIs, AWS, and CI/CD automation by Natesh L.';

export const metadata = {
  title: 'Blog',
  description,
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    url: '/blog',
    title: 'Blog',
    description,
    siteName: 'Natesh L',
    locale: 'en_US',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Natesh L — Blog' }],
  },
};

export default function BlogIndex() {
  const posts = getPosts();
  const tags = [...new Set(posts.flatMap((p) => p.tags))];
  return (
    <main id="main">
      <section className="cosmic-banner relative overflow-hidden text-white">
        <div className="hero-mesh pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="hero-stars pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="in relative">
          <span className="kicker text-mint">Engineering Blog</span>
          <h1 className="page-title mb-0 text-white">Notes from the build.</h1>
          <p className="mt-4 mb-0 max-w-2xl text-[17px] leading-[1.7] text-[#a3aab8]">
            Practical guides on full-stack development, React architecture, Node.js and Express.js
            APIs, AWS, and CI/CD automation.
          </p>

          <div className="mt-7 flex flex-wrap gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#cbd5e1]">
            <span className="rounded-full border border-solid border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-mint">
              {posts.length} Published Guides
            </span>
            <span className="rounded-full border border-solid border-white/15 bg-white/[0.04] px-3.5 py-1.5">
              {tags.length} Topics
            </span>
          </div>
        </div>
      </section>

      <section className="bg-alabaster py-16 sm:py-20">
        <div className="in">
          {posts.length ? (
            <BlogList
              posts={posts.map((p) => ({ ...p, date: formatDate(p.date), body: undefined }))}
              tags={tags}
            />
          ) : (
            <p className="empty">No posts yet. Check back soon.</p>
          )}
        </div>
      </section>
    </main>
  );
}
