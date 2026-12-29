import { useEffect, useLayoutEffect, useState } from 'react';
import { ArrowRight, Clock, Search } from 'lucide-react';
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
// How many cards show before "Show more". The rest stay in the page, hidden, so every link is still there for crawlers.
const PAGE = 24;
const START_HERE = { href: '/blog/how-to-stop-nail-biting', title: 'How to stop nail biting: the complete guide' };

// The search, the topic and how far down the list is open live in the page's own history entry, so "Back" from an
// article returns to the same list and the same place. A fresh visit has no such entry and starts at the top.
interface Saved { tag: string; query: string; shown: number; y: number }
const KEY = 'blogList';
function savedList(): Partial<Saved> {
  if (typeof window === 'undefined') return {};
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (nav?.type !== 'back_forward') return {};
  const s = (window.history?.state as Record<string, unknown> | null)?.[KEY];
  return s && typeof s === 'object' ? s as Partial<Saved> : {};
}

export function BlogIndex() {
  useTheme('light');
  const [saved] = useState(savedList);
  const [activeTag, setActiveTag] = useState(saved.tag && ALL_TAGS.includes(saved.tag) ? saved.tag : 'All');
  const [query, setQuery] = useState(saved.query ?? '');
  const [shown, setShown] = useState(saved.shown ?? PAGE);

  useLayoutEffect(() => {
    if (saved.y) window.scrollTo({ top: saved.y, behavior: 'instant' });
  }, [saved]);
  useEffect(() => {
    const save = () => window.history.replaceState(
      { ...window.history.state, [KEY]: { tag: activeTag, query, shown, y: window.scrollY } satisfies Saved }, '');
    window.addEventListener('pagehide', save);
    return () => window.removeEventListener('pagehide', save);
  }, [activeTag, query, shown]);

  // Every word has to be in the title, the description or the topic.
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const posts = BLOG_INDEX.filter(p => {
    if (activeTag !== 'All' && p.tag !== activeTag) return false;
    const text = `${p.title} ${p.description} ${p.tag}`.toLowerCase();
    return words.every(w => text.includes(w));
  });

  return (
    <div className="sg-page min-h-dvh bg-[color:var(--sg-ground)]">

      <div className="sg-page"><SiteHeader current="blog" /></div>

      {/* Header: every heading on the site is sentence case, and no kicker
          label sits above it. The h1 and lede are mirrored in server.js. */}
      <main id="main">
      <header className="sg-container pt-28 pb-8 lg:pt-32">
        <PageHero>
        <nav aria-label="Breadcrumb" className="sg-note mb-8 flex items-center gap-2">
          <a href="/" className="-my-2.5 py-2.5 hover:text-[color:var(--sg-ink)]">Home</a>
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

        <label className="relative mt-8 block max-w-md">
          <span className="sr-only">Search the articles</span>
          <Search size={18} aria-hidden="true" className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-[color:var(--sg-ink-2)]" />
          <input
            type="search"
            value={query}
            onChange={e => { setQuery(e.target.value); setShown(PAGE); }}
            placeholder={`Search ${BLOG_INDEX.length} articles`}
            className="min-h-12 w-full rounded-full border border-[color:var(--sg-rule)] bg-white pe-4 ps-11 text-base text-[color:var(--sg-ink)] placeholder:text-[color:var(--sg-ink-2)] focus:border-[color:var(--sg-accent)] focus:outline-none focus:ring-2 focus:ring-[color:var(--sg-accent)]"
          />
        </label>
        <p role="status" className="sr-only">{words.length > 0 ? `${posts.length} articles found` : ''}</p>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {ALL_TAGS.map(tag => (
            <button
              key={tag}
              type="button"
              aria-pressed={activeTag === tag}
              onClick={() => { setActiveTag(tag); setShown(PAGE); }}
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
          {posts.map((post, i) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={`group flex-col rounded-2xl border border-[color:var(--sg-rule)] bg-white p-5 transition-colors hover:border-[color:var(--sg-accent)] sm:p-6 ${i < shown ? 'flex' : 'hidden'}`}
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

        {posts.length > shown && (
          <div className="mt-10 flex flex-col items-center gap-3">
            <button type="button" onClick={() => setShown(n => n + PAGE)} className="sg-btn sg-btn-ink">Show more articles</button>
            <p className="sg-note">Showing {shown} of {posts.length}</p>
          </div>
        )}

        {posts.length === 0 && (
          <p className="sg-body py-20 text-center">No articles match. Try another word or topic.</p>
        )}
      </div>
      </main>

      <div className="sg-page"><SiteFooter /></div>
    </div>
  );
}
