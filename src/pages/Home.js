import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import PlayStoreButton from '../components/PlayStoreButton';
import StaticNoise from '../components/StaticNoise';
import AdSlot from '../components/AdSlot';
import { AD_SLOTS } from '../ads/config';
import { SCAN_COLORS } from '../scanColors';
import { GUIDES, getGuide } from '../guides';

const causes = [
  {
    title: 'Static elements',
    desc: 'Status bars, navigation buttons, and persistent overlays leave permanent shadows on OLED panels over time.',
  },
  {
    title: 'High brightness',
    desc: 'Running your display at maximum brightness accelerates pixel degradation, especially in hot climates.',
  },
  {
    title: 'Extended usage',
    desc: 'Long gaming sessions, always-on displays, and continuous app usage concentrate wear on repeated pixel areas.',
  },
];

// Guides featured on the home page (all of them are listed at /guides).
const FEATURED_GUIDES = [
  'burn-in-vs-image-retention',
  'can-oled-burn-in-be-fixed',
  'check-used-oled-for-burn-in',
  'oled-monitor-burn-in',
].map(getGuide);

const appModes = [
  { title: 'Scan', desc: 'Display solid colors across your screen to easily identify where burn-in has occurred.' },
  { title: 'Prevention', desc: 'Create custom overlays to protect vulnerable screen areas from burn-in caused by static UI elements.' },
  { title: 'Fix', desc: 'Cycles random colors across the screen to help temporary image retention fade.' },
  { title: 'Screen Off', desc: 'Black out your display while apps keep running, with a floating toggle, clock, and anti burn-in drift.' },
];

// A monitor showing a flat gray test screen with a taskbar burned into the bottom edge.
const GhostMonitor = () => (
  <figure className="relative mx-auto mt-20 max-w-[920px] sm:mt-24">
    <div aria-hidden="true" className="screen-glow absolute inset-x-[4%] top-[2%] h-[80%]" />
    <div
      role="img"
      aria-label="A monitor showing a flat gray test screen, with the faint ghost of a taskbar and its icons burned in along the bottom"
      className="relative"
    >
      <div className="rounded-[20px] border border-[#23262c] bg-raised p-2.5 shadow-[0_30px_80px_-20px_rgba(207,227,255,0.18)] sm:p-3.5">
        <div className="relative aspect-video overflow-hidden rounded-[10px] bg-[#808080]">
          <div className="absolute inset-x-0 bottom-0 flex h-[7%] items-center justify-center gap-[1.4%] bg-[#7a7a7a]">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="aspect-square w-[2.4%] rounded-[3px] bg-[#767676]" />
            ))}
          </div>
          <span className="absolute bottom-[1.6%] right-[2%] h-[3.4%] w-[7%] rounded-[3px] bg-[#797979]" />
        </div>
      </div>
      <div className="mx-auto h-8 w-[16%] border-x border-[#23262c] bg-raised sm:h-14" />
      <div className="mx-auto h-2.5 w-[34%] rounded-md bg-[#15171b]" />
    </div>
    <figcaption className="mt-6 text-sm text-faint">
      On a flat gray screen, a taskbar that sat there for months shows through.
    </figcaption>
  </figure>
);

const Home = () => (
  <main>
    <section className="mx-auto max-w-page px-5 pt-20 text-center sm:px-7 sm:pt-24">
      <h1 className="mx-auto max-w-[980px] text-[44px] font-semibold leading-none tracking-display sm:text-7xl lg:text-[92px]">
        Is that ghost on your OLED screen burn-in?
      </h1>
      <p className="mx-auto mt-6 max-w-[580px] text-lg text-dim sm:text-[19px]">
        Free tools to check your screen and fade temporary image retention, right in your browser. Plus plain guides
        to what actually helps when it&apos;s real burn-in, and how to keep it from getting worse.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link to="/scan" className="btn btn-primary">
          Scan your screen
        </Link>
        <Link to="/guides/burn-in-vs-image-retention" className="btn btn-secondary">
          Burn-in or image retention?
        </Link>
      </div>
      <GhostMonitor />
    </section>

    <section aria-label="Free tools" className="mx-auto max-w-page px-5 pt-32 sm:px-7 sm:pt-36">
      <div className="grid gap-5 md:grid-cols-2">
        <Link
          to="/fix"
          className="group flex flex-col overflow-hidden rounded-[20px] border border-line bg-panel transition-colors duration-150 hover:border-line-strong"
        >
          <div className="px-8 pt-9 sm:px-10 sm:pt-10">
            <h2 className="text-[28px] font-semibold tracking-heading sm:text-[30px]">Pixel refresh</h2>
            <p className="mt-2.5 max-w-[400px] text-dim">
              Fills the screen with changing random colors. It can help temporary image retention fade in 15 to 30
              minutes. It can&apos;t undo true burn-in.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 font-medium text-glow">
              Open pixel refresh
              <ChevronRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
            </span>
          </div>
          <div className="relative mx-8 mt-10 sm:mx-10">
            <div aria-hidden="true" className="screen-glow absolute inset-x-[10%] -bottom-[10%] top-[10%]" />
            <StaticNoise id="home-noise" seed={3} className="relative h-[200px] w-full rounded-t-[14px]" opacity={0.85} />
          </div>
        </Link>

        <Link
          to="/scan"
          className="group flex flex-col overflow-hidden rounded-[20px] border border-line bg-panel transition-colors duration-150 hover:border-line-strong"
        >
          <div className="px-8 pt-9 sm:px-10 sm:pt-10">
            <h2 className="text-[28px] font-semibold tracking-heading sm:text-[30px]">Burn-in scan</h2>
            <p className="mt-2.5 max-w-[400px] text-dim">
              Fills your screen with eight solid colors. Gray and white show ghost images and uneven patches best.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 font-medium text-glow">
              Start a scan
              <ChevronRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
            </span>
          </div>
          <div aria-hidden="true" className="mx-8 mt-10 grid h-[200px] grid-cols-4 overflow-hidden rounded-t-[14px] sm:mx-10">
            {SCAN_COLORS.map((c) => (
              <div key={c.id} style={{ backgroundColor: c.hex }} />
            ))}
          </div>
        </Link>
      </div>
      <p className="mt-6 text-center text-sm text-faint">
        Both tools are free, need no sign-up, and work on any device with a browser.
      </p>
    </section>

    <section aria-labelledby="what-is" className="mx-auto max-w-[880px] px-5 pt-32 sm:px-7 sm:pt-36">
      <h2 id="what-is" className="text-center text-[32px] font-semibold leading-[1.08] tracking-heading sm:text-5xl">
        OLED pixels make their own light. That&apos;s why they wear.
      </h2>
      <p className="mx-auto mt-5 max-w-[620px] text-center text-lg text-dim">
        OLED burn-in occurs when static images displayed for extended periods leave permanent ghost images on your
        screen. This happens because OLED pixels emit their own light and gradually degrade unevenly over time. Unlike
        temporary image retention, true burn-in represents uneven pixel wear that persists even when the display is
        powered off. Retention fades with normal use; burn-in can only be compensated for by the display&apos;s own refresh
        cycle or removed with a new panel. Prevention is what makes the real difference.
      </p>

      <dl className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-3">
        {causes.map(({ title, desc }) => (
          <div key={title}>
            <dt className="font-medium text-white">{title}</dt>
            <dd className="mt-1.5 text-[15px] text-dim">{desc}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-16 border-t border-line">
        {FEATURED_GUIDES.map((g) => (
          <Link
            key={g.slug}
            to={`/guides/${g.slug}`}
            className="group flex items-center justify-between gap-5 border-b border-line px-1 py-5 transition-colors duration-150 hover:bg-panel sm:px-3"
          >
            <span>
              <span className="block text-[17px] font-medium text-white">{g.title}</span>
              <span className="block text-sm text-faint">{g.summary}</span>
            </span>
            <ChevronRight aria-hidden="true" className="h-4 w-4 flex-none text-faint transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
          </Link>
        ))}
      </div>
      <p className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[15px]">
        <Link to="/guides" className="link">
          All {GUIDES.length} guides
        </Link>
        <Link to="/learn" className="link">
          What OLED burn-in is
        </Link>
      </p>
    </section>

    {/* Ad between two text sections, away from the hero and the tool links. */}
    <AdSlot slot={AD_SLOTS.homeMid} className="mx-auto max-w-[880px] px-5 pt-24 sm:px-7" />

    <section id="app" aria-labelledby="app-title" className="mx-auto max-w-page px-5 pt-32 sm:px-7 sm:pt-36">
      <div className="flex flex-wrap items-center gap-14 rounded-3xl border border-line bg-panel px-7 py-12 sm:p-14">
        <div className="min-w-0 flex-[1_1_380px]">
          <h2 id="app-title" className="text-[30px] font-semibold leading-[1.08] tracking-heading sm:text-[44px]">
            Protection that runs while you use your phone.
          </h2>
          <p className="mt-4 max-w-[480px] text-dim">
            The web tools check your screen and help retention fade. The free Android app adds overlays for static bars
            and a screen-off mode that keeps your apps running.
          </p>
          <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {appModes.map(({ title, desc }) => (
              <div key={title}>
                <dt className="font-medium text-white">{title}</dt>
                <dd className="mt-1 text-sm text-dim">{desc}</dd>
              </div>
            ))}
          </dl>
          <PlayStoreButton className="mt-9" />
        </div>

        <div className="relative mx-auto flex-[0_1_260px]">
          <div aria-hidden="true" className="screen-glow absolute -inset-x-[20%] inset-y-[8%]" />
          <div
            role="img"
            aria-label="A phone in Screen Off mode: a black screen showing only a dim clock"
            className="relative mx-auto aspect-[9/19] w-[220px] rounded-[36px] border border-[#23262c] bg-raised p-[9px]"
          >
            <div className="flex h-full flex-col items-center justify-center gap-1 rounded-[28px] bg-black">
              <span aria-hidden="true" className="mock-clock text-[40px] font-medium tracking-heading text-faint" />
              <span aria-hidden="true" className="mock-apps-running text-xs text-dim" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
);

export default Home;
