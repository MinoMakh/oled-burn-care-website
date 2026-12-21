import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { SCAN_COLORS } from '../scanColors';

const lookFor = [
  {
    title: 'Ghost images',
    desc: 'Faint outlines of previously displayed content — like a status bar, keyboard, or navigation buttons — visible against the solid color.',
    sample: (
      <div className="relative h-full bg-[#808080]">
        <div className="absolute inset-x-3 top-2.5 h-2.5 rounded-[3px] bg-[#767676]" />
      </div>
    ),
  },
  {
    title: 'Uneven patches',
    desc: 'Areas that appear slightly darker or discolored compared to the surrounding screen, indicating uneven pixel wear.',
    sample: (
      <div className="relative h-full bg-white">
        <div className="absolute inset-y-0 right-0 w-[38%] bg-[#ececec]" />
      </div>
    ),
  },
  {
    title: 'Color shifts',
    desc: 'Colors that look tinted or washed out in specific areas, especially visible on gray or white backgrounds.',
    sample: (
      <div className="relative h-full bg-[#808080]">
        <div className="absolute inset-y-0 left-0 w-[45%] bg-[#857f7d]" />
      </div>
    ),
  },
];

const Scan = () => {
  const containerRef = useRef(null);
  const [selected, setSelected] = useState('gray');
  const [started, setStarted] = useState(false);
  const [uiHidden, setUiHidden] = useState(false);
  const [hintSeen, setHintSeen] = useState(false);
  const [pseudoFullscreen, setPseudoFullscreen] = useState(false);

  const index = SCAN_COLORS.findIndex((c) => c.id === selected);
  const active = SCAN_COLORS[index];

  const step = useCallback(
    (dir) => setSelected(SCAN_COLORS[(index + dir + SCAN_COLORS.length) % SCAN_COLORS.length].id),
    [index]
  );

  const end = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    setPseudoFullscreen(false);
    setStarted(false);
    setUiHidden(false);
  }, []);

  const start = async () => {
    setStarted(true);
    setUiHidden(false);
    const el = containerRef.current;
    if (el?.requestFullscreen && !document.fullscreenElement) {
      try {
        await el.requestFullscreen();
        return;
      } catch (e) {
        /* refused: fall back to covering the window */
      }
    }
    if (!document.fullscreenElement) setPseudoFullscreen(true);
  };

  // Leaving fullscreen (Esc or the browser's control) ends the scan.
  useEffect(() => {
    const onChange = () => {
      if (!document.fullscreenElement) {
        setStarted(false);
        setUiHidden(false);
      }
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  // Arrow keys change color during a scan; Esc ends the fallback overlay.
  useEffect(() => {
    if (!started) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Escape' && pseudoFullscreen) end();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [started, pseudoFullscreen, step, end]);

  useEffect(() => {
    if (!pseudoFullscreen) return undefined;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [pseudoFullscreen]);

  const controlsPointer = uiHidden ? 'pointer-events-none' : 'pointer-events-auto';

  const toggleUi = () => {
    setUiHidden((v) => !v);
    setHintSeen(true);
  };

  return (
    <main>
      <section className="mx-auto max-w-[1000px] px-5 pt-16 text-center sm:px-7">
        <h1 className="text-[40px] font-semibold leading-[1.04] tracking-display sm:text-[64px]">
          Scan your screen for burn-in
        </h1>
        <p className="mx-auto mt-4 max-w-[600px] text-lg text-dim sm:text-[19px]">
          Display solid colors on your screen to identify where burn-in has occurred. Look for faint ghost images, uneven
          patches, or discoloration against each solid color.
        </p>
      </section>

      <section aria-label="Scan tool" className="relative mx-auto mt-14 max-w-[1000px] px-5 sm:px-7">
        <div aria-hidden="true" className="screen-glow absolute inset-x-[10%] top-[4%] h-[60%]" />
        <div className="relative overflow-hidden rounded-3xl border border-line bg-panel">
          <div
            id="scan-tool-container"
            ref={containerRef}
            className={started ? 'fixed inset-0 z-50' : 'relative h-[300px] sm:h-auto sm:aspect-[16/7]'}
            style={{ backgroundColor: active.hex }}
          >
            {!started && (
              <span className="absolute left-5 top-5 rounded-full bg-black/85 px-3 py-1 text-[13px] text-[#cfd3da]">
                Preview: {active.label}
              </span>
            )}

            {started && (
              <>
                <button
                  type="button"
                  onClick={toggleUi}
                  aria-label={uiHidden ? 'Show controls' : 'Hide controls for a clean inspection'}
                  className="absolute inset-0 h-full w-full cursor-pointer"
                />

                <div
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ease-out ${
                    uiHidden ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  <div className="absolute right-4 top-[max(16px,env(safe-area-inset-top))]">
                    <button
                      type="button"
                      onClick={end}
                      tabIndex={uiHidden ? -1 : 0}
                      className={`${controlsPointer} flex h-11 items-center gap-2 rounded-full bg-black/85 px-4 text-sm text-white ring-1 ring-white/10 transition-transform duration-150 ease-out active:scale-[0.97]`}
                    >
                      <X aria-hidden="true" className="h-4 w-4" /> Exit scan
                    </button>
                  </div>

                  {!hintSeen && (
                    <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-black/85 px-4 py-2 text-sm text-white">
                      Tap anywhere to hide the controls
                    </p>
                  )}

                  <div className="absolute inset-x-0 bottom-0 flex justify-center px-4 pb-[max(24px,env(safe-area-inset-bottom))]">
                    <div className={`${controlsPointer} flex items-center gap-1 rounded-full bg-black/85 p-1.5 ring-1 ring-white/10`}>
                      <button
                        type="button"
                        onClick={() => step(-1)}
                        tabIndex={uiHidden ? -1 : 0}
                        aria-label="Previous color"
                        className="hidden h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 sm:flex"
                      >
                        <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                      </button>
                      <div role="group" aria-label="Test color" className="flex items-center gap-2 px-1.5 sm:gap-1.5 sm:px-1">
                        {SCAN_COLORS.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => setSelected(c.id)}
                            tabIndex={uiHidden ? -1 : 0}
                            aria-label={c.label}
                            aria-pressed={c.id === selected}
                            className={`h-7 w-7 rounded-full ring-1 ring-white/25 transition-shadow duration-150 sm:h-8 sm:w-8 ${
                              c.id === selected ? 'shadow-[0_0_0_2px_#000,0_0_0_4px_#fff]' : ''
                            }`}
                            style={{ backgroundColor: c.hex }}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => step(1)}
                        tabIndex={uiHidden ? -1 : 0}
                        aria-label="Next color"
                        className="hidden h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 sm:flex"
                      >
                        <ChevronRight aria-hidden="true" className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-8 p-6 sm:p-8">
            <div>
              <p id="scan-color" className="text-sm text-dim">
                Test color
              </p>
              <div role="group" aria-labelledby="scan-color" className="mt-3 flex flex-wrap gap-2.5">
                {SCAN_COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelected(c.id)}
                    aria-label={c.label}
                    aria-pressed={c.id === selected}
                    className={`h-11 w-11 rounded-full ring-1 ring-white/15 transition-shadow duration-150 ${
                      c.id === selected ? 'shadow-[0_0_0_3px_#08090b,0_0_0_5px_#eef1f6]' : ''
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
              <p className="mt-3 text-[15px]">
                {active.label}
                {active.note && <span className="text-faint"> {active.note}</span>}
              </p>
            </div>

            <div className="w-full sm:w-auto sm:min-w-[300px]">
              <button type="button" onClick={start} className="btn btn-primary h-[58px] w-full text-lg">
                <Maximize2 aria-hidden="true" className="h-4 w-4" /> Start scan
              </button>
              <p className="mt-2.5 text-center text-[13px] text-dim">
                Opens fullscreen. Tap to hide the controls; arrow keys change color; Esc exits.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="scan-how" className="mx-auto max-w-[1000px] px-5 pt-32 sm:px-7">
        <h2 id="scan-how" className="text-[28px] font-semibold tracking-heading sm:text-[38px]">
          How to scan for burn-in
        </h2>
        <dl className="mt-8 grid gap-x-12 gap-y-8 border-t border-line pt-8 md:grid-cols-2">
          <div>
            <dt className="font-medium text-white">How do I detect burn-in?</dt>
            <dd className="mt-2 text-[15px] text-dim">
              Select a color and look closely at your screen. Burn-in appears as faint ghost images, shadowy patches, or
              uneven areas visible against the solid color. Gray and white are especially effective at revealing
              burn-in.
            </dd>
          </div>
          <div>
            <dt className="font-medium text-white">Which color should I use?</dt>
            <dd className="mt-2 text-[15px] text-dim">
              Gray and white tend to show burn-in most clearly. Red, green, and blue help identify specific pixel
              degradation. Try several colors — some burn-in is only visible against certain backgrounds.
            </dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="scan-look" className="mx-auto max-w-[1000px] px-5 pt-32 sm:px-7">
        <h2 id="scan-look" className="text-[28px] font-semibold tracking-heading sm:text-[38px]">
          What to look for
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {lookFor.map(({ title, desc, sample }) => (
            <div key={title} className="rounded-[18px] border border-line bg-panel p-5">
              <div aria-hidden="true" className="h-[110px] overflow-hidden rounded-xl">
                {sample}
              </div>
              <h3 className="mt-5 text-[17px] font-semibold">{title}</h3>
              <p className="mt-1.5 text-[15px] text-dim">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="scan-next" className="mx-auto max-w-[1000px] px-5 pt-32 sm:px-7">
        <div className="rounded-3xl border border-line bg-panel px-7 py-12 text-center sm:p-14">
          <h2 id="scan-next" className="text-[28px] font-semibold tracking-heading sm:text-[38px]">
            Found a ghost image? Find out if it will fade.
          </h2>
          <p className="mx-auto mt-3 max-w-[480px] text-dim">
            Image retention fades within hours or days; burn-in stays. A simple two-day test tells you which one you
            have, and what to do next.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/guides/burn-in-vs-image-retention" className="btn btn-primary">
              Burn-in or image retention?
            </Link>
            <Link to="/fix" className="btn btn-secondary">
              Try a pixel refresh
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Scan;
