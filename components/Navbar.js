'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiArrowUpRight } from 'react-icons/fi';
import { profile, navLinks } from '../data/portfolio';
import ThemeSwitcher from './ThemeSwitcher';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const home = pathname === '/';
  const inBlog = pathname.startsWith('/blog');

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    return () => document.body.classList.remove('nav-open');
  }, [open]);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="site-header">
      <Link className="logo" href="/">{profile.name}</Link>
      <button
        className="menu-btn"
        type="button"
        aria-expanded={open}
        aria-controls="nv"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="nv" className={open ? 'open' : undefined} aria-label="Main" onClick={(e) => e.target.closest('a') && setOpen(false)}>
        {navLinks.map((l) => (
          <a key={l.href} href={home ? l.href : `/${l.href}`}>{l.label}</a>
        ))}
        <Link href="/blog" aria-current={inBlog ? 'page' : undefined} className={inBlog ? 'on' : undefined}>Blog</Link>
        <ThemeSwitcher />
        <a className="dl-nav" href={home ? '#contact' : '/#contact'}>
          <FiArrowUpRight aria-hidden="true" /> Start a project
        </a>
      </nav>
    </header>
  );
}
