// Google AdSense setup for oledburncare.com.
// The loader script and the ownership meta tag live in public/index.html; ads.txt in public/.

export const ADSENSE_CLIENT = 'ca-pub-6891924929536489';

// One display unit per placement, so AdSense reports show which position earns.
export const AD_SLOTS = {
  fixBelowContent: '6877815134', // /fix, below "How It Works"
  homeMid: '6692489013', // home, between the "What is OLED Burn-in?" and tools sections
  learnArticle: '1805838898', // /learn, between articles (used twice); also once in each /guides/<slug> article
  faqEnd: '9492757220', // /faq, after the question list
};

// Ads are requested only on the live site: never on localhost or Vercel preview URLs,
// so development and previews can't create invalid impressions.
const AD_HOSTS = ['www.oledburncare.com', 'oledburncare.com'];

export const adsEnabled = () =>
  typeof window !== 'undefined' && AD_HOSTS.includes(window.location.hostname);
