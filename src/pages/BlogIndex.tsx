import { useState } from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { BLOG_INDEX } from '../data/blogIndex';
import { useTheme } from '../hooks/useTheme';
import { SiteHeader } from '../components/site/SiteHeader';
import { SiteFooter } from '../components/site/SiteFooter';
import { PageHero } from '../components/site/PageHero';
import { TAG_PILL } from '../components/blog/tagPill';

// Topics by size, biggest first, with their counts: "Humor (1)" beside
// "Treatment (33)" in insertion order told a reader nothing about where the
// depth is.
const TAG_COUNTS = BLOG_INDEX.reduce<Record<string, number>>((acc, p) => {
  acc[p.tag] = (acc[p.tag] ?? 0) + 1;
  return acc;
}, {});
const ALL_TAGS = ['All', ...Object.keys(TAG_COUNTS).sort((a, b) => TAG_COUNTS[b] - TAG_COUNTS[a] || a.localeCompare(b))];
const START_HERE = { href: '/blog/how-to-stop-nail-biting', title: 'How to stop nail biting: the complete guide' };

export function BlogIndex() {
  useTheme('light');
  const [activeTag, setActiveTag] = useState('All');

  const posts = activeTag === 'All'
    ? BLOG_INDEX
    : BLOG_INDEX.filter(p => p.tag === activeTag);

  return (
    <div className="sg-page min-h-dvh bg-[color:var(--sg-ground)]">

      <div className="sg-page"><SiteHeader current="blog" /></div>

      {/* Header: every heading on the site is sentence case, and no kicker
          label sits above it. The h1 and lede are mirrored in server.js. */}
      <main id="main">
      <header className="sg-container pt-28 pb-8 lg:pt-32">
        <PageHero>
        <nav aria-label="Breadcrumb" className="sg-note mb-8 flex items-center gap-2">
          <a href="/" className="hover:text-[color:var(--sg-ink)]">Home</a>
          <span aria-hidden="true">/</span>
          <span className="min-w-0 truncate text-[color:var(--sg-ink)]">Blog</span>
        </nav>
        <h1 className="sg-h1-md">Nail biting <span className="sg-hl">resources</span></h1>
        <p className="sg-lede sg-measure mt-4">
          Research-backed articles on habit psychology, treatment options, and the science of breaking body-focused repetitive behaviours.
        </p>

        {/* The main guide was card 52 of 144 in date order. The crawler copy
            in server.js carries the same line. */}
        <p className="sg-small mt-5">
          New here? Start with <a href={START_HERE.href} className="sg-link">{START_HERE.title}</a>.
        </p>
        </PageHero>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {ALL_TAGS.map(tag => (
            <button
              key={tag}
              type="button"
              aria-pressed={activeTag === tag}
              onClick={() => setActiveTag(tag)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-[0.9375rem] font-semibold transition-colors ${
                activeTag === tag
                  ? 'border-[color:var(--sg-deep)] bg-[color:var(--sg-deep)] text-white'
                  : 'border-[color:var(--sg-rule)] bg-white text-[color:var(--sg-ink-2)] hover:border-[color:var(--sg-ink-2)] hover:text-[color:var(--sg-ink)]'
              }`}
            >
              {tag}
              <span className={`ml-1.5 tabular-nums ${activeTag === tag ? 'text-white/80' : 'text-[color:var(--sg-ink-2)]'}`}>
                {tag === 'All' ? BLOG_INDEX.length : TAG_COUNTS[tag]}
              </span>
            </button>
          ))}
        </div>
      </header>

      {/* Post grid: plain plates, no hover lift. On a phone each card is the
          title and its tag only, so 144 articles are a list to scan rather
          than a 40,000px scroll; every link stays in the page for crawlers. */}
      <div className="sg-container pb-20">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {posts.map(post => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col rounded-2xl border border-[color:var(--sg-rule)] bg-white p-5 transition-colors hover:border-[color:var(--sg-accent)] sm:p-6"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className={TAG_PILL}>{post.tag}</span>
                <span className="sg-note flex items-center gap-1">
                  <Clock size={12} aria-hidden="true" />
                  {post.readingMinutes} min
                </span>
              </div>

              <h2 className="text-[1.0625rem] font-bold leading-snug group-hover:text-[color:var(--sg-accent)] sm:mb-2 sm:line-clamp-3">
                {post.title}
              </h2>

              <p className="sg-small mb-4 hidden flex-1 line-clamp-3 sm:block">
                {post.description}
              </p>

              <span className="mt-3 hidden items-center gap-1.5 text-[0.9375rem] font-semibold text-[color:var(--sg-accent)] sm:mt-auto sm:inline-flex">
                Read article
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>

        {posts.length === 0 && (
          <p className="sg-body py-20 text-center">No posts in this category yet.</p>
        )}
      </div>
      </main>

      <div className="sg-page"><SiteFooter /></div>
    </div>
  );
}
