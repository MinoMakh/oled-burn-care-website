import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { PLAY_STORE_URL } from './PlayStoreButton';

const navLinks = [
  { to: '/fix', label: 'Fix' },
  { to: '/scan', label: 'Scan' },
  { to: '/guides', label: 'Guides' },
  { to: '/learn', label: 'Learn' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

const linkClass = ({ isActive }) =>
  `text-sm transition-colors duration-150 hover:text-white ${isActive ? 'text-white' : 'text-dim'}`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-ink/80 backdrop-blur-md transition-colors duration-200 ${
        scrolled || open ? 'border-line' : 'border-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-[68px] max-w-page items-center justify-between gap-6 px-5 sm:px-7">
        <Logo />

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} className={linkClass}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary btn-sm hidden md:inline-flex"
        >
          Android app
        </a>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-fg md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="menu-panel border-t border-line md:hidden">
          <ul className="mx-auto max-w-page px-5 py-3">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `flex h-12 items-center text-lg ${isActive ? 'text-white' : 'text-dim'}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mx-auto max-w-page px-5 pb-6">
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-full">
              Get the Android app
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export { navLinks };
export default Navbar;
