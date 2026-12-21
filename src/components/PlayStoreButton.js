import React from 'react';

export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.oledcare.oledburncare&pcampaignid=web_share';

// "Get it on Google Play" as a site button. variant: 'primary' (white) or 'secondary' (outline).
const PlayStoreButton = ({ className = '', variant = 'primary', size = 'default' }) => (
  <a
    href={PLAY_STORE_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`btn ${variant === 'primary' ? 'btn-primary' : 'btn-secondary'} ${size === 'small' ? 'btn-sm' : ''} ${className}`}
  >
    <img src="/google-play-store-icon.svg" alt="" aria-hidden="true" className="h-[18px] w-[18px]" />
    Get it on Google Play
  </a>
);

export default PlayStoreButton;
