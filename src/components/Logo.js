import React from 'react';
import { Link } from 'react-router-dom';

// Wordmark: a small lit screen outline next to the name.
const Logo = ({ className = '' }) => (
  <Link to="/" className={`flex items-center gap-2.5 font-semibold text-white ${className}`}>
    <span
      aria-hidden="true"
      className="block h-3 w-[18px] rounded-[3px] border-[1.5px] border-glow shadow-[0_0_10px_rgba(207,227,255,0.55)]"
    />
    OLED Burn Care
  </Link>
);

export default Logo;
