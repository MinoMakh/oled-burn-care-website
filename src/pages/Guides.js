import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { GUIDES } from '../guides';

// /guides: every guide, grouped by what the reader is trying to do.
const GROUPS = [
  { title: 'Is it burn-in?', slugs: ['burn-in-vs-image-retention', 'check-used-oled-for-burn-in'] },
  { title: 'What can be done about it', slugs: ['can-oled-burn-in-be-fixed'] },
  {
    title: 'Settings for your device',
    slugs: ['samsung-galaxy-burn-in', 'pixel-iphone-burn-in', 'oled-tv-burn-in-settings', 'oled-monitor-burn-in'],
  },
];

const Guides = () => {
  const bySlug = Object.fromEntries(GUIDES.map((g) => [g.slug, g]));
  return (
    <main className="mx-auto max-w-prose px-5 pt-16 sm:px-7">
      <h1 className="text-[40px] font-semibold leading-[1.04] tracking-display sm:text-[60px]">OLED burn-in guides</h1>
      <p className="mt-5 text-lg text-dim sm:text-[19px]">
        Practical guides to telling burn-in from image retention, what actually reduces it, and the settings that slow
        it down on phones, TVs and monitors.
      </p>

      {GROUPS.map((group) => (
        <section key={group.title} aria-label={group.title} className="mt-14">
          <h2 className="text-sm font-medium text-dim">{group.title}</h2>
          <ul className="mt-3 border-t border-line">
            {group.slugs.map((slug) => {
              const g = bySlug[slug];
              return (
                <li key={slug}>
                  <Link
                    to={`/guides/${slug}`}
                    className="group flex items-center justify-between gap-5 border-b border-line py-5 transition-colors duration-150 hover:bg-panel sm:px-3"
                  >
                    <span>
                      <span className="block text-[17px] font-medium text-white">{g.title}</span>
                      <span className="mt-1 block text-[15px] text-dim">{g.summary}</span>
                    </span>
                    <ChevronRight
                      aria-hidden="true"
                      className="h-4 w-4 flex-none text-faint transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <p className="mt-14 text-[15px] text-dim">
        New to OLED burn-in? Start with{' '}
        <Link to="/learn" className="link">
          what burn-in is and why it happens
        </Link>
        , or check your own screen with the{' '}
        <Link to="/scan" className="link">
          burn-in scanner
        </Link>
        .
      </p>
    </main>
  );
};

export default Guides;
