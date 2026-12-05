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
    <main className="page" id="main">
      <div className="in narrow">
        <p className="kicker">Blog</p>
        <h1 className="page-title">Notes from the build.</h1>
        <p className="sub">
          Practical guides on full-stack development, Node.js and Express.js APIs, AWS and CI/CD automation.
        </p>
        {posts.length ? (
          <BlogList posts={posts.map((p) => ({ ...p, date: formatDate(p.date), body: undefined }))} tags={tags} />
        ) : (
          <p className="empty">No posts yet. Check back soon.</p>
        )}
      </div>
    </main>
  );
}
