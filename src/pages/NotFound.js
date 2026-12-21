import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <main className="mx-auto max-w-prose px-5 pt-24 text-center sm:px-7">
    <p className="text-[96px] font-semibold leading-none tracking-display text-white/90 sm:text-[140px]">404</p>
    <h1 className="mt-6 text-[28px] font-semibold tracking-heading sm:text-[36px]">Page not found</h1>
    <p className="mx-auto mt-4 max-w-[460px] text-lg text-dim">
      The page you&apos;re looking for doesn&apos;t exist. It may have been moved or the URL may be incorrect.
    </p>
    <div className="mt-9 flex flex-wrap justify-center gap-3">
      <Link to="/" className="btn btn-primary">
        Back to home
      </Link>
      <Link to="/fix" className="btn btn-secondary">
        Start pixel refresh
      </Link>
    </div>
  </main>
);

export default NotFound;
