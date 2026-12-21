import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import PlayStoreButton from '../components/PlayStoreButton';
import { GUIDES } from '../guides';
import AdSlot from '../components/AdSlot';
import { AD_SLOTS } from '../ads/config';

const preventionTips = [
  { title: 'Reduce brightness', desc: 'Keep brightness below 50-60% when possible. Higher brightness speeds up pixel wear.' },
  { title: 'Use dark mode', desc: 'OLED pixels are off when displaying black. Dark themes drastically reduce pixel usage across your display.' },
  { title: 'Shorter screen timeout', desc: 'Set your screen timeout to 30 seconds or less. Every second the display is off saves pixel lifespan.' },
  { title: 'Enable auto-brightness', desc: 'Auto-brightness adjusts to ambient light, preventing unnecessary brightness in dark environments.' },
  { title: 'Change wallpapers regularly', desc: 'Rotate wallpapers with different colors and patterns. Avoid static wallpapers with bright, fixed elements.' },
  { title: 'Use pixel shifting', desc: 'If your device offers pixel shifting or screen shift, enable it. Small periodic movements prevent static image retention.' },
  { title: 'Hide navigation bar', desc: 'Use gesture navigation instead of on-screen buttons. The nav bar is a common burn-in culprit.' },
  { title: 'Take breaks', desc: 'Give your display periodic rest. Long gaming or video sessions concentrate wear on specific pixel areas.' },
];

const myths = [
  {
    myth: 'A pixel refresh video or app can repair burn-in.',
    fact: 'Burn-in is permanent wear in the pixels themselves. Flashing colors can help temporary image retention fade, but against burn-in they can only age the rest of the screen to match. TVs and monitors have built-in compensation cycles that correct for wear properly.',
  },
  {
    myth: 'OLED screens will always burn in eventually.',
    fact: 'Burn-in comes from the same bright element in the same place for very long periods. With varied content, sensible brightness and a few settings changes, many OLED screens never show it in normal use.',
  },
  {
    myth: 'Burn-in and image retention are the same thing.',
    fact: 'Image retention is temporary — a faint ghost that fades with normal use. Burn-in is permanent uneven pixel wear. Telling them apart takes a day or two of normal use.',
  },
  {
    myth: 'Only cheap OLED screens get burn-in.',
    fact: 'Burn-in can affect any OLED display, regardless of price. It\'s an inherent property of OLED technology, though newer panels resist it better.',
  },
  {
    myth: 'Leaving the screen on all night will fix burn-in.',
    fact: 'Leaving your screen on static content makes burn-in worse, not better. Turning the screen off, or leaving a TV in standby so its compensation cycle can run, is what helps.',
  },
];

const causes = [
  { title: 'Status bars & navigation', desc: 'The always-visible top and bottom of your screen display the same icons, time, and buttons for thousands of hours. These are the #1 cause of visible burn-in on smartphones.' },
  { title: 'Gaming HUDs', desc: 'Heads-up displays with health bars, minimaps, and scores remain in fixed positions during gaming sessions, creating concentrated pixel wear in those areas.' },
  { title: 'Always-on display', desc: 'While modern AOD implementations shift the content slightly, older or static implementations can cause burn-in where the clock and icons persist.' },
  { title: 'High brightness usage', desc: 'Running at maximum brightness forces pixels to emit more light, accelerating their degradation. This is especially impactful combined with static content.' },
  { title: 'Extended viewing sessions', desc: 'Binge-watching shows or long work sessions with the same app mean the same pixels are active for extended periods, creating uneven wear patterns.' },
  { title: 'Keyboard areas', desc: 'The keyboard region of your screen is illuminated far more than the content area during typing, potentially creating a faint burn-in line at the keyboard\'s top edge.' },
];

const H2 = ({ children }) => (
  <h2 className="text-[28px] font-semibold leading-tight tracking-heading sm:text-[36px]">{children}</h2>
);

const Learn = () => (
  <main>
    <header className="mx-auto max-w-prose px-5 pt-16 sm:px-7">
      <h1 className="text-[40px] font-semibold leading-[1.04] tracking-display sm:text-[60px]">
        Understanding OLED burn-in
      </h1>
      <p className="mt-5 text-lg text-dim sm:text-[19px]">
        Everything you need to know about how OLED burn-in happens, how to tell if you have it, and what you can do
        about it.
      </p>
      <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
        {[
          ['#what-is-burnin', 'What it is'],
          ['#causes', 'Causes'],
          ['#prevention', 'Prevention'],
          ['#myths', 'Myths'],
          ['#repair', 'Repair'],
          ['#guides', 'Guides'],
        ].map(([href, label]) => (
          <a
            key={href}
            href={href}
            className="rounded-full border border-line-strong px-4 py-1.5 text-sm text-dim transition-colors duration-150 hover:border-dim hover:text-white"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>

    <article id="what-is-burnin" className="mx-auto max-w-prose scroll-mt-24 px-5 pt-24 sm:px-7">
      <H2>What is OLED burn-in?</H2>
      <div className="mt-6 space-y-5 text-[17px] leading-[1.7] text-dim">
        <p>
          OLED (Organic Light-Emitting Diode) displays create images using millions of individual pixels, each producing
          its own light. Unlike LCD panels that use a single backlight, OLED pixels age independently — and that&apos;s
          where burn-in comes from.
        </p>
        <p>
          When certain pixels are used more intensely or more frequently than others (like the always-visible status bar,
          navigation buttons, or a game HUD), they degrade unevenly. The result is a faint but persistent &quot;ghost&quot;
          image that&apos;s visible even when viewing other content.
        </p>
        <p>
          Think of it like a path worn into grass — the more you walk the same route, the more visible the path becomes.
          Burn-in is the visible trail left by repeated pixel usage patterns.
        </p>
      </div>

      <div className="mt-10 rounded-[20px] border border-line bg-panel p-6 sm:p-8">
        <h3 className="text-lg font-semibold">Burn-in vs. image retention</h3>
        <p className="mt-3 text-dim">
          <strong className="font-medium text-white">Image retention</strong> is temporary — a faint ghost that fades
          within minutes or hours. It happens when pixels briefly &quot;remember&quot; a previous image.{' '}
          <strong className="font-medium text-white">Burn-in</strong> is permanent — uneven pixel wear that persists
          regardless of what&apos;s displayed. Retention fades with normal use, and a short pixel refresh session can speed
          it up. Burn-in does not fade: it can only be compensated for by the display or hidden by a new panel.{' '}
          <Link to="/guides/burn-in-vs-image-retention" className="link">
            How to tell which one you have
          </Link>
        </p>
      </div>

      <div className="mt-4 rounded-[20px] border border-line bg-panel p-6 sm:p-8">
        <h3 className="text-lg font-semibold">OLED vs AMOLED</h3>
        <p className="mt-3 text-dim">
          Whether your device uses <strong className="font-medium text-white">OLED</strong> or{' '}
          <strong className="font-medium text-white">AMOLED</strong> (Active-Matrix OLED) technology, both are susceptible
          to burn-in. AMOLED adds a thin-film transistor backplane for faster response and lower power, but it doesn&apos;t
          prevent pixel aging. If you have either type of display, the same prevention and fix techniques apply — and our
          tools work for both.
        </p>
      </div>
    </article>

    <AdSlot slot={AD_SLOTS.learnArticle} className="mx-auto max-w-prose px-5 pt-16 sm:px-7" />

    <article id="causes" className="mx-auto max-w-prose scroll-mt-24 px-5 pt-24 sm:px-7">
      <H2>What causes OLED burn-in?</H2>
      <dl className="mt-8 border-t border-line">
        {causes.map((item) => (
          <div key={item.title} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[200px_1fr] sm:gap-8">
            <dt className="font-medium text-white">{item.title}</dt>
            <dd className="text-[15px] text-dim">{item.desc}</dd>
          </div>
        ))}
      </dl>
    </article>

    <article id="prevention" className="mx-auto max-w-prose scroll-mt-24 px-5 pt-24 sm:px-7">
      <H2>Prevention tips</H2>
      <p className="mt-4 text-[17px] text-dim">
        The best burn-in treatment is prevention. These habits will significantly extend your display&apos;s lifespan:
      </p>
      <dl className="mt-8 grid gap-x-10 gap-y-7 border-t border-line pt-8 sm:grid-cols-2">
        {preventionTips.map((tip) => (
          <div key={tip.title}>
            <dt className="font-medium text-white">{tip.title}</dt>
            <dd className="mt-1.5 text-[15px] text-dim">{tip.desc}</dd>
          </div>
        ))}
      </dl>
    </article>

    <AdSlot slot={AD_SLOTS.learnArticle} className="mx-auto max-w-prose px-5 pt-16 sm:px-7" />

    <section id="myths" aria-labelledby="myths-title" className="mx-auto max-w-prose scroll-mt-24 px-5 pt-24 sm:px-7">
      <h2 id="myths-title" className="text-[28px] font-semibold leading-tight tracking-heading sm:text-[36px]">
        Myths vs. facts
      </h2>
      <div className="mt-8 border-t border-line">
        {myths.map(({ myth, fact }) => (
          <div key={myth} className="border-b border-line py-6">
            <p className="text-[17px] font-medium text-white">
              <span className="mr-2 text-faint">Myth:</span>
              {myth}
            </p>
            <p className="mt-2 text-[15px] text-dim">
              <span className="mr-2 font-medium text-glow">Fact:</span>
              {fact}
            </p>
          </div>
        ))}
      </div>
    </section>

    <section aria-labelledby="action-title" className="mx-auto max-w-page px-5 pt-24 sm:px-7">
      <div className="rounded-3xl border border-line bg-panel px-7 py-12 sm:p-14">
        <div className="mx-auto max-w-[620px] text-center">
          <h2 id="action-title" className="text-[28px] font-semibold leading-tight tracking-heading sm:text-[38px]">
            Take action with OLED Burn Care
          </h2>
          <p className="mt-4 text-dim">
            Our free web tools help you check your screen for burn-in and fade temporary image retention, right in your
            browser. To protect an Android phone day to day, the app adds:
          </p>
        </div>
        <dl className="mx-auto mt-10 grid max-w-[620px] gap-x-10 gap-y-4 sm:grid-cols-2">
          {[
            ['Scan Mode', 'detect burn-in'],
            ['Fix Mode', 'pixel refresh'],
            ['Prevention Mode', 'custom overlays'],
            ['Screen Off Mode', 'anti-drift'],
          ].map(([name, what]) => (
            <div key={name} className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
              <dt className="font-medium text-white">{name}</dt>
              <dd className="text-sm text-dim">{what}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <PlayStoreButton />
          <Link to="/scan" className="btn btn-secondary">
            Try the free tools
          </Link>
        </div>
      </div>
    </section>

    <section id="repair" aria-labelledby="repair-title" className="mx-auto max-w-prose scroll-mt-24 px-5 pt-24 sm:px-7">
      <h2 id="repair-title" className="text-[28px] font-semibold leading-tight tracking-heading sm:text-[36px]">
        When burn-in won&apos;t go away
      </h2>
      <p className="mt-5 text-[17px] text-dim">
        If a ghost image is still visible after a few days of normal use, it is burn-in rather than image retention, and
        no app or video will remove it. The realistic options are:
      </p>
      <ul className="mt-6 space-y-3 text-[17px] text-dim">
        {[
          'On a TV or monitor, run the manufacturer’s long refresh cycle once. It measures the panel and compensates for wear, but it is not routine maintenance.',
          'Check the warranty and your consumer rights. Some brands cover burn-in, especially on recent OLED monitors.',
          'Replace the panel, through the manufacturer or an authorized repairer. It is the only complete fix.',
        ].map((line) => (
          <li key={line} className="flex gap-3">
            <span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 flex-none rounded-full bg-glow" />
            {line}
          </li>
        ))}
      </ul>
      <p className="mt-8 text-[17px] text-dim">
        Each option, and what it costs, is covered in{' '}
        <Link to="/guides/can-oled-burn-in-be-fixed" className="link">
          Can OLED burn-in be fixed?
        </Link>
      </p>
    </section>

    <section id="guides" aria-labelledby="guides-title" className="mx-auto max-w-prose scroll-mt-24 px-5 pt-24 sm:px-7">
      <h2 id="guides-title" className="text-[28px] font-semibold leading-tight tracking-heading sm:text-[36px]">
        In-depth guides
      </h2>
      <ul className="mt-8 border-t border-line">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link
              to={`/guides/${g.slug}`}
              className="flex items-center justify-between gap-5 border-b border-line py-5 transition-colors duration-150 hover:bg-panel sm:px-3"
            >
              <span>
                <span className="block text-[17px] font-medium text-white">{g.title}</span>
                <span className="mt-1 block text-[15px] text-dim">{g.summary}</span>
              </span>
              <ChevronRight aria-hidden="true" className="h-4 w-4 flex-none text-faint" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  </main>
);

export default Learn;
