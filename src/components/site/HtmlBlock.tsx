import { useEffect, useRef, useState } from 'react';

// The HTML part of an article section: a comparison table, a list of sources, questions and answers. Shared by the blog
// and the comparison pages so a wide table behaves the same in both: from four columns up it is wider than the reading
// column on a computer, and where it still does not fit, the edge fades to show that it scrolls.
export function HtmlBlock({ html, heading }: { html: string; heading: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);
  const columns = (html.match(/<tr[\s\S]*?<\/tr>/)?.[0].match(/<th[\s>]/g) ?? []).length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setMore(el.scrollWidth - el.clientWidth - Math.abs(el.scrollLeft) > 8);
    measure();
    el.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      el.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [html]);

  const label = `${heading}, scrolls sideways on small screens`; // i18n-ignore: the articles and comparison pages are English only
  return (
    <div
      ref={ref}
      className={`mt-4 overflow-x-auto blog-html-block${columns >= 4 ? ' blog-html-block--wide' : ''}`}
      data-more={more || undefined}
      role="region"
      aria-label={label}
      tabIndex={0}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
