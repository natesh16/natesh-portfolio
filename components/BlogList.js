'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FiArrowRight,
  FiCode,
  FiCpu,
  FiGitBranch,
  FiLayers,
  FiLayout,
  FiServer,
  FiTerminal,
  FiZap,
} from 'react-icons/fi';

function getCoverMeta(post) {
  const haystack = `${post.title} ${(post.tags || []).join(' ')}`.toLowerCase();
  if (haystack.includes('git')) return { Icon: FiGitBranch, label: 'Git & Workflow' };
  if (haystack.includes('express') || haystack.includes('rest api'))
    return { Icon: FiServer, label: 'Backend & API' };
  if (haystack.includes('node')) return { Icon: FiTerminal, label: 'Node.js & npm' };
  if (haystack.includes('async') || haystack.includes('es6'))
    return { Icon: FiZap, label: 'Modern ES6+' };
  if (haystack.includes('javascript') || haystack.includes('dom'))
    return { Icon: FiCpu, label: 'JavaScript & DOM' };
  if (haystack.includes('flexbox') || haystack.includes('grid') || haystack.includes('css'))
    return { Icon: FiLayout, label: 'CSS & Layout' };
  if (haystack.includes('dialog') || haystack.includes('semantic') || haystack.includes('html'))
    return { Icon: FiLayers, label: 'HTML & A11y' };
  return { Icon: FiCode, label: 'Engineering' };
}

export default function BlogList({ posts, tags }) {
  const [tag, setTag] = useState('All');
  const shown = (p) => tag === 'All' || p.tags.includes(tag);

  return (
    <>
      {tags.length ? (
        <div className="wrapchips filter" role="tablist" aria-label="Filter posts by category">
          {['All', ...tags].map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              className="chip"
              aria-selected={tag === t}
              onClick={() => setTag(t)}
            >
              {t}
            </button>
          ))}
        </div>
      ) : null}
      <ul className="post-feed">
        {posts.map((p) => {
          const { Icon, label } = getCoverMeta(p);
          const primaryTag = p.tags?.[0] || label;
          return (
            <li key={p.slug} hidden={!shown(p)}>
              <Link href={`/blog/${p.slug}`} className="post-card">
                <div className="post-card-cover">
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw"
                      className="post-card-img"
                    />
                  ) : (
                    <div className="post-card-fallback" aria-hidden="true">
                      <span className="post-card-fallback-grid" />
                      <span className="post-card-fallback-glow" />
                      <div className="post-card-fallback-inner">
                        <span className="post-card-fallback-icon">
                          <Icon size={22} />
                        </span>
                        <span className="post-card-fallback-label">{label}</span>
                      </div>
                    </div>
                  )}
                  <span className="post-card-badge">{primaryTag}</span>
                </div>

                <div className="post-card-body">
                  <div className="post-card-meta">
                    <span className="mono">{p.date} · {p.minutes} min read</span>
                  </div>
                  <h2>{p.title}</h2>
                  <p>{p.summary || 'Read the full guide and code examples.'}</p>
                  <div className="post-card-foot">
                    <span className="read">
                      Read post <FiArrowRight aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
