import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import AdSlot from '../components/AdSlot';
import { AD_SLOTS } from '../ads/config';
import { getGuide, formatDate } from '../guides';
import NotFound from './NotFound';

// One guide article (/guides/:slug). The guide's Body decides where its single ad goes.
const Guide = () => {
  const { slug } = useParams();
  const guide = getGuide(slug);
  if (!guide) return <NotFound />;

  const { Body } = guide;
  const related = guide.related.map(getGuide).filter(Boolean);
  const ad = <AdSlot slot={AD_SLOTS.learnArticle} className="-mx-5 sm:mx-0" />;

  return (
    <main className="mx-auto max-w-prose px-5 pt-12 sm:px-7 sm:pt-16">
      <nav aria-label="Breadcrumb" className="text-sm text-faint">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link to="/" className="transition-colors duration-150 hover:text-white">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/guides" className="transition-colors duration-150 hover:text-white">
              Guides
            </Link>
          </li>
        </ol>
      </nav>

      <header className="mt-6">
        <h1 className="text-[34px] font-semibold leading-[1.08] tracking-heading sm:text-[46px]">{guide.title}</h1>
        <p className="mt-5 text-lg text-dim sm:text-[19px]">{guide.description}</p>
        <p className="mt-5 text-sm text-faint">
          Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
        </p>
      </header>

      <article className="article mt-10 border-t border-line pt-2">
        <Body ad={ad} />
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-20">
          <h2 id="related-title" className="text-xl font-semibold">
            Related guides
          </h2>
          <ul className="mt-4 border-t border-line">
            {related.map((g) => (
              <li key={g.slug}>
                <Link
                  to={`/guides/${g.slug}`}
                  className="group flex items-center justify-between gap-5 border-b border-line py-4 transition-colors duration-150 hover:bg-panel sm:px-2"
                >
                  <span>
                    <span className="block font-medium text-white">{g.title}</span>
                    <span className="mt-0.5 block text-sm text-faint">{g.summary}</span>
                  </span>
                  <ChevronRight aria-hidden="true" className="h-4 w-4 flex-none text-faint" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px]">
            <Link to="/guides" className="link">
              All guides
            </Link>
          </p>
        </section>
      )}
    </main>
  );
};

export default Guide;
