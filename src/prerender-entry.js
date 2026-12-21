// Build-time entry for scripts/prerender.mjs: renders one route to static HTML.
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App, { pageMeta } from './App';

export { pageMeta };

export const render = (url) =>
  renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
