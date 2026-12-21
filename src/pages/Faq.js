import React from 'react';
import { Link } from 'react-router-dom';
import Accordion from '../components/Accordion';
import AdSlot from '../components/AdSlot';
import { AD_SLOTS } from '../ads/config';

// Also used for the FAQPage structured data in App.js, so the visible answers and the
// structured data always match.
export const faqs = [
  {
    question: 'Is burn-in the same as image retention?',
    answer: 'No. Image retention is temporary — a faint ghost image that fades within minutes to hours. It happens when pixels briefly "remember" a previous image. Burn-in is permanent uneven pixel wear that persists regardless of what\'s displayed. Retention fades on its own; burn-in does not, and no app can reverse it.',
  },
  {
    question: 'Can OLED burn-in actually be fixed?',
    answer: 'Not reversed, no. Burn-in is permanent wear in the organic material of the affected pixels. What you can do: let a TV or monitor run its built-in compensation cycle, which adjusts how pixels are driven so the wear is less visible; check whether your warranty covers it; or replace the panel, which is the only complete fix. Pixel refresh tools like ours mainly help temporary image retention. Against real burn-in, they can at best even out the look by adding wear to the rest of the screen.',
  },
  {
    question: 'How does the pixel refresh Fix Tool work?',
    answer: 'The Fix Tool fills your screen with rapidly changing random colors, so every pixel shows constantly varying content. That helps temporary image retention fade, the same way varied, moving video does. It does not restore worn pixels, so it cannot undo true burn-in.',
  },
  {
    question: 'How long should I run the Fix Tool?',
    answer: 'For image retention, 15 to 30 minutes at your normal brightness is usually enough. If a ghost is still visible after a couple of sessions and a day of normal use, it is probably burn-in, and longer sessions will not remove it; they only add wear to the rest of the screen.',
  },
  {
    question: 'Does dark mode really help prevent burn-in?',
    answer: 'Yes. In OLED technology, black pixels are switched off — they emit no light and do not age while off. Dark mode means fewer pixels are lit, especially in the status bar, keyboard and app headers where burn-in usually starts. Combined with lower brightness, dark mode is one of the most effective burn-in prevention steps.',
  },
  {
    question: 'Should I be worried about burn-in on a new phone?',
    answer: 'Not much, if you use it normally. Burn-in comes from the same bright element in the same place for very long periods. Use auto-brightness, dark mode and gesture navigation, keep the screen timeout short, and avoid leaving static content on screen at high brightness for hours, such as navigation on a car mount in the sun.',
  },
  {
    question: 'Is OLED burn-in covered under warranty?',
    answer: 'It varies by manufacturer, device type and country. Several OLED monitor brands explicitly cover burn-in for two or three years. For phones and TVs, policies are less clear, and some manufacturers treat burn-in as normal wear. Photograph the problem on a gray test screen, keep your proof of purchase, and ask the manufacturer for a written answer. Local consumer law may also apply.',
  },
  {
    question: 'What\'s the difference between the web tools and the Android app?',
    answer: 'The web tools offer a pixel refresh mode and a burn-in scanner that work in your browser — no download needed. The Android app adds Scan Mode to detect burn-in with multiple test colors, Prevention Mode for custom overlays that protect vulnerable areas, and Screen Off Mode with anti-drift protection. The app also runs in the background and integrates more deeply with your device.',
  },
  {
    question: 'Will running the Fix Tool damage my screen?',
    answer: 'It cannot cause burn-in, because nothing on screen stays still. But like any bright content, it adds a little ordinary wear to every pixel while it runs. Keep sessions short, use your normal brightness rather than the maximum, and do not run it for hours hoping to fix real burn-in.',
  },
  {
    question: 'What\'s the best brightness level for preventing burn-in?',
    answer: 'As low as is comfortable for the room. OLED wear speeds up with brightness, so everyday brightness matters more than any other setting. Auto-brightness is a good default because it keeps the screen no brighter than your surroundings need. Avoid long sessions at maximum brightness, especially with static content.',
  },
  {
    question: 'Can burn-in happen on TVs and monitors too?',
    answer: 'Yes. Any OLED display can experience burn-in — phones, tablets, TVs, and monitors. TVs are particularly vulnerable if you watch the same channel with a persistent logo (like a news network). Monitors can burn in from static desktop elements like taskbars. TVs and monitors also have built-in protections such as pixel shift, logo dimming and automatic refresh cycles; leave them on, and leave the set plugged in so the cycles can run.',
  },
  {
    question: 'How do I know if I have burn-in or just image retention?',
    answer: 'Display a solid white or solid gray screen and look for faint ghost images. Take a photo, use the screen normally for a day or two, and check again with the same color and brightness. If the ghost has faded, it was image retention. If it looks the same, it is burn-in. Our free Scan tool shows the test colors in your browser.',
  },
];

const Faq = () => (
  <main>
    <header className="mx-auto max-w-prose px-5 pt-16 sm:px-7">
      <h1 className="text-[40px] font-semibold leading-[1.04] tracking-display sm:text-[60px]">OLED burn-in FAQ</h1>
      <p className="mt-5 text-lg text-dim sm:text-[19px]">
        Common questions about OLED burn-in — what it is, whether it can be fixed, how to prevent it, and how our tools
        can help.
      </p>
    </header>

    <section aria-label="Frequently Asked Questions about OLED burn-in" className="mx-auto max-w-prose px-5 pt-12 sm:px-7">
      <div className="border-t border-line">
        {faqs.map((faq) => (
          <Accordion key={faq.question} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </section>

    {/* Ad after the question list, with space on both sides to keep it clear of the
        questions above and the buttons below. */}
    <AdSlot slot={AD_SLOTS.faqEnd} className="mx-auto max-w-prose px-5 pt-16 sm:px-7" />

    <section aria-labelledby="faq-more" className="mx-auto max-w-page px-5 pt-24 sm:px-7">
      <div className="rounded-3xl border border-line bg-panel px-7 py-12 text-center sm:p-14">
        <h2 id="faq-more" className="text-[28px] font-semibold tracking-heading sm:text-[36px]">
          Still have questions about OLED burn-in?
        </h2>
        <p className="mx-auto mt-3 max-w-[480px] text-dim">
          Learn more about what causes burn-in and how to prevent it, or try our free tools.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/fix" className="btn btn-primary">
            Start pixel refresh
          </Link>
          <Link to="/learn" className="btn btn-secondary">
            Learn about burn-in
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  </main>
);

export default Faq;
