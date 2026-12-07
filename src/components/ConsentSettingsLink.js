import React, { useEffect, useState } from 'react';
import { adsEnabled } from '../ads/config';

// "Privacy & cookie settings" link: re-opens Google's consent message (Privacy & messaging,
// a Google-certified CMP) so visitors from the EEA, UK and Switzerland can change their choice.
// Shown only where that message applies (TCF gdprApplies). Google shows its own
// "Do not sell or share" link to visitors from US states with privacy laws.
const queue = (callbacks) => {
  window.googlefc = window.googlefc || {};
  window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
  window.googlefc.callbackQueue.push(callbacks);
};

const ConsentSettingsLink = ({ className = '' }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!adsEnabled()) return undefined;
    let cancelled = false;
    queue({
      CONSENT_API_READY: () => {
        if (typeof window.__tcfapi !== 'function') return;
        window.__tcfapi('addEventListener', 2, (tcData, success) => {
          if (!success || !tcData) return;
          if (!cancelled) setVisible(Boolean(tcData.gdprApplies));
          window.__tcfapi('removeEventListener', 2, () => {}, tcData.listenerId);
        });
      },
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => queue({ CONSENT_API_READY: () => window.googlefc.showRevocationMessage() })}
      className={className}
    >
      Privacy &amp; cookie settings
    </button>
  );
};

export default ConsentSettingsLink;
