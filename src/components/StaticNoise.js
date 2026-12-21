import React from 'react';

// A still frame of random full-color pixels, drawn by an SVG filter (no animation).
// `id` must be unique on the page: it names the filter.
const StaticNoise = ({ id, seed = 3, frequency = 0.65, className = '', opacity = 1 }) => (
  <svg aria-hidden="true" className={`block ${className}`} preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 225">
    <filter id={id} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency={frequency} numOctaves="1" seed={seed} />
      <feComponentTransfer>
        <feFuncR type="discrete" tableValues="0 1" />
        <feFuncG type="discrete" tableValues="0 1" />
        <feFuncB type="discrete" tableValues="0 1" />
        <feFuncA type="discrete" tableValues="1 1" />
      </feComponentTransfer>
    </filter>
    <rect width="400" height="225" filter={`url(#${id})`} opacity={opacity} />
  </svg>
);

export default StaticNoise;
