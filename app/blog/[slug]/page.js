import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost, getPosts, formatDate } from '../../../lib/blog';
import { renderMarkdown } from '../../../lib/markdown';
import { SITE_NAME, SITE_URL, absoluteUrl, jsonLdString } from '../../../lib/site';
import Comments from '../../../components/Comments';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}` },
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    openGraph: {
      type: 'article',
      url: `/blog/${post.slug}`,
      title: post.title,
      description: post.summary,
      siteName: SITE_NAME,
      locale: 'en_US',
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      authors: [SITE_URL],
      tags: post.tags,
      ...(post.image
        ? { images: [{ url: post.image, alt: post.title }] }
        : { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: post.title }] }),
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.summary,
      images: [post.image || '/opengraph-image'],
    },
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const all = getPosts();
  const i = all.findIndex((p) => p.slug === slug);
  const newer = all[i - 1];
  const older = all[i + 1];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(`/blog/${post.slug}`) },
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: { '@type': 'Person', name: SITE_NAME, url: SITE_URL },
    publisher: { '@type': 'Person', name: SITE_NAME, url: SITE_URL },
    keywords: post.tags.join(', '),
    inLanguage: 'en',
    ...(post.image ? { image: absoluteUrl(post.image), thumbnailUrl: absoluteUrl(post.image) } : {}),
  };

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />

      <section className="cosmic-banner relative overflow-hidden text-white">
        <div className="hero-mesh pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="hero-stars pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="in relative">
          <div className="mx-auto max-w-[820px]">
            <Link
              href="/blog"
              className="mb-7 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.1em] text-mint transition hover:text-white"
            >
              ← All posts
            </Link>

            <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-[12px] text-[#a3aab8]">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span className="text-mint">{post.minutes} min read</span>
            </div>

            <h1 className="mb-0 text-[clamp(2rem,4.6vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
              {post.title}
            </h1>

            {post.summary ? (
              <p className="mt-5 mb-0 text-[17px] leading-[1.7] text-[#a3aab8]">{post.summary}</p>
            ) : null}

            {post.tags.length ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-solid border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[11.5px] text-mint"
                  >
                    {t}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="bg-alabaster py-14 sm:py-20">
        <div className="in">
          <article className="mx-auto max-w-[780px]">
            <div className="prose">{renderMarkdown(post.body)}</div>
            <Comments slug={post.slug} />
            <nav className="post-nav" aria-label="More posts">
              {newer ? (
                <Link href={`/blog/${newer.slug}`} className="post-nav-card">
                  <span className="mono">← Newer</span>
                  <span>{newer.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {older ? (
                <Link href={`/blog/${older.slug}`} className="post-nav-card post-nav-next">
                  <span className="mono">Older →</span>
                  <span>{older.title}</span>
                </Link>
              ) : (
                <span />
              )}
            </nav>
          </article>
        </div>
      </section>
    </main>
  );
}
