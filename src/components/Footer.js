import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import ConsentSettingsLink from './ConsentSettingsLink';
import PlayStoreButton from './PlayStoreButton';
import { GUIDES } from '../guides';

const columns = [
  {
    title: 'Tools',
    links: [
      { to: '/scan', label: 'Burn-in scanner' },
      { to: '/fix', label: 'Pixel refresh' },
    ],
  },
  {
    title: 'Guides',
    links: [...GUIDES.map((g) => ({ to: `/guides/${g.slug}`, label: g.shortTitle })), { to: '/guides', label: 'All guides' }],
  },
  {
    title: 'OLED Burn Care',
    links: [
      { to: '/learn', label: 'What is OLED burn-in?' },
      { to: '/faq', label: 'FAQ' },
      { to: '/about', label: 'About' },
      { to: '/contact', label: 'Contact' },
    ],
  },
];

const Footer = () => (
  <footer aria-label="Site footer" className="mt-32 border-t border-line">
    <div className="mx-auto grid max-w-page gap-12 px-5 py-14 sm:px-7 md:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_1.2fr_1fr_1.2fr]">
      <div>
        <Logo />
        <p className="mt-4 max-w-[34ch] text-sm text-faint">
          Free tools and plain guides to help you check for, understand and prevent OLED burn-in on any device.
        </p>
      </div>

      {columns.map((col) => (
        <div key={col.title}>
          <h2 className="text-sm font-medium text-white">{col.title}</h2>
          <ul className="mt-4 space-y-3">
            {col.links.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="text-sm text-dim transition-colors duration-150 hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div>
        <h2 className="text-sm font-medium text-white">Android app</h2>
        <p className="mt-4 text-sm text-dim">Scan, Prevention, Fix and Screen Off modes on your phone.</p>
        <PlayStoreButton variant="secondary" size="small" className="mt-5" />
      </div>
    </div>

    <div className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-col gap-4 px-5 py-6 text-sm text-faint sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <p>&copy; {new Date().getFullYear()} OLED Burn Care</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/privacy-policy" className="transition-colors duration-150 hover:text-white">
            Privacy policy
          </Link>
          <ConsentSettingsLink className="transition-colors duration-150 hover:text-white" />
          <Link to="/contact" className="transition-colors duration-150 hover:text-white">
            Contact
          </Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
