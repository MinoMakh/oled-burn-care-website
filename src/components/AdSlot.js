import React, { useEffect, useRef, useState } from 'react';
import { ADSENSE_CLIENT, adsEnabled } from '../ads/config';

// One responsive AdSense display unit.
// - Requests an ad once per mount. Each route renders its own page component, so a mount is a
//   new page view; the unit is never refreshed on the same page (AdSense forbids refreshing).
// - Takes no space and shows no label until Google reports the slot as filled, so unfilled
//   slots (for example before the site is approved) leave the page unchanged.
// - Place it only between blocks of text, well away from buttons, links and the tool canvases.
const AdSlot = ({ slot, className = '' }) => {
  const insRef = useRef(null);
  const pushedRef = useRef(false);
  const [filled, setFilled] = useState(false);
  const enabled = adsEnabled();

  useEffect(() => {
    const ins = insRef.current;
    if (!enabled || !ins) return undefined;

    const update = () => setFilled(ins.getAttribute('data-ad-status') === 'filled');
    const observer = new MutationObserver(update);
    observer.observe(ins, { attributes: true, attributeFilter: ['data-ad-status'] });
    update();

    // Never push twice for the same <ins> (React StrictMode re-runs effects in development).
    if (!pushedRef.current && !ins.hasAttribute('data-adsbygoogle-status')) {
      pushedRef.current = true;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        // Blocked or missing script: the page works without the ad.
      }
    }
    return () => observer.disconnect();
  }, [enabled]);

  if (!enabled) {
    if (process.env.NODE_ENV === 'production') return null;
    return (
      <div className={className}>
        <div className="border border-dashed border-border rounded-lg py-6 text-center text-xs font-mono text-muted">
          Ad slot {slot} (ads load only on www.oledburncare.com)
        </div>
      </div>
    );
  }

  return (
    <aside aria-label="Advertisement" className={`${filled ? 'py-6' : ''} ${className}`}>
      {filled && (
        <p className="text-center text-[11px] uppercase tracking-widest text-muted/70 mb-2 font-mono">
          Advertisements
        </p>
      )}
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
};

export default AdSlot;
