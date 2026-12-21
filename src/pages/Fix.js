import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Minimize2, Pause, Play, Square } from 'lucide-react';
import PlayStoreButton from '../components/PlayStoreButton';
import StaticNoise from '../components/StaticNoise';
import WarningNote from '../components/WarningNote';
import AdSlot from '../components/AdSlot';
import { AD_SLOTS } from '../ads/config';

const DURATIONS = [
  { minutes: 15, label: '15 min' },
  { minutes: 30, label: '30 min' },
  { minutes: 60, label: '60 min' },
];
const BREAK_EVERY = 30 * 60; // seconds
const HIDE_CONTROLS_AFTER = 3000; // ms

const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

const tips = [
  {
    title: 'Use your normal brightness',
    desc: 'Higher brightness can make retention fade a little faster, but it also wears every pixel faster. Your everyday level is the better trade-off.',
  },
  {
    title: '15 to 30 minutes',
    desc: 'That is usually enough for image retention. If the ghost is unchanged after a couple of sessions, it is probably burn-in, and longer sessions will not remove it.',
  },
  { title: 'Scan before and after', desc: 'Compare the same test color before and after, at the same brightness.', link: true },
];

const howItWorks = [
  {
    q: 'What does the Fix Tool do?',
    a: 'It fills your screen with rapidly changing random colors, so every pixel shows constantly varying content. That helps temporary image retention fade, the same way varied, moving video does.',
  },
  {
    q: 'Can it fix burn-in?',
    a: 'No tool can reverse true burn-in: it is permanent wear in the affected pixels. Against burn-in, a refresh session can at best even out the look by adding wear to the rest of the screen, which is why we do not recommend long sessions for it. TVs and monitors have built-in compensation cycles for that, and severe burn-in needs a new panel.',
  },
  {
    q: 'How long should I run it?',
    a: 'For image retention, 15 to 30 minutes at your normal brightness is usually enough. Use fullscreen so the whole screen is covered, and take a break if you run it longer.',
  },
  {
    q: 'Want more control?',
    a: 'The full Android app includes Scan Mode to detect burn-in, Prevention Mode for custom overlays, and Screen Off Mode with anti-drift features.',
  },
];

// Fills the canvas with random opaque colors, reusing one pixel buffer per canvas size.
const useNoisePainter = () => {
  const cache = useRef({ w: 0, h: 0, image: null, pixels: null });
  return useCallback((canvas) => {
    const ctx = canvas.getContext('2d');
    const { width: w, height: h } = canvas;
    if (!ctx || !w || !h) return;
    const c = cache.current;
    if (c.w !== w || c.h !== h) {
      c.image = ctx.createImageData(w, h);
      c.pixels = new Uint32Array(c.image.data.buffer);
      c.w = w;
      c.h = h;
    }
    const px = c.pixels;
    for (let i = 0; i < px.length; i += 1) px[i] = 0xff000000 | ((Math.random() * 0x1000000) >>> 0);
    ctx.putImageData(c.image, 0, 0);
  }, []);
};

const Switch = ({ checked, onChange, labelledBy, disabled }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-labelledby={labelledBy}
    disabled={disabled}
    onClick={() => onChange(!checked)}
    className={`relative h-[30px] w-[52px] flex-none rounded-full border border-line-strong transition-colors duration-200 disabled:opacity-50 ${
      checked ? 'bg-glow' : 'bg-[#15171b]'
    }`}
  >
    <span
      className={`absolute left-[3px] top-[3px] h-[22px] w-[22px] rounded-full transition-transform duration-200 ease-out motion-reduce:transition-none ${
        checked ? 'translate-x-[22px] bg-black' : 'bg-faint'
      }`}
    />
  </button>
);

const HudButton = ({ onClick, children, label }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className="flex h-10 items-center gap-2 rounded-full px-3.5 text-sm text-fg transition-[background-color,transform] duration-150 ease-out hover:bg-white/10 active:scale-[0.97]"
  >
    {children}
  </button>
);

const Fix = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const paint = useNoisePainter();

  const [minutes, setMinutes] = useState(15);
  const [breakOn, setBreakOn] = useState(true);
  const [phase, setPhase] = useState('idle'); // idle | running | paused | done
  const [elapsed, setElapsed] = useState(0);
  const [showBreak, setShowBreak] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [pseudoFullscreen, setPseudoFullscreen] = useState(false); // fallback where the Fullscreen API is missing
  const [controlsVisible, setControlsVisible] = useState(true);

  const lastBreakRef = useRef(0);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const limit = minutes ? minutes * 60 : null;
  const immersive = (isFullscreen || pseudoFullscreen) && phase !== 'idle' && phase !== 'done';
  const sessionActive = phase === 'running' || phase === 'paused';

  // Keep the canvas bitmap the same size as its box.
  useEffect(() => {
    const canvas = canvasRef.current;
    const box = containerRef.current;
    if (!canvas || !box) return undefined;
    const fit = () => {
      const w = Math.round(box.clientWidth);
      const h = Math.round(box.clientHeight);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        if (phaseRef.current !== 'running') paint(canvas); // a still frame as the preview
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
  }, [paint]);

  // Draw new noise every frame while running.
  useEffect(() => {
    if (phase !== 'running') return undefined;
    let raf;
    const loop = () => {
      if (canvasRef.current) paint(canvasRef.current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [phase, paint]);

  // Session clock.
  useEffect(() => {
    if (phase !== 'running') return undefined;
    const id = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [phase]);

  const leaveFullscreen = useCallback(() => {
    if (typeof document !== 'undefined' && document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
    setPseudoFullscreen(false);
  }, []);

  // End of session, and the break reminder.
  useEffect(() => {
    if (phase !== 'running' || elapsed === 0) return;
    if (limit && elapsed >= limit) {
      setPhase('done');
      leaveFullscreen();
    } else if (breakOn && elapsed % BREAK_EVERY === 0 && lastBreakRef.current !== elapsed) {
      lastBreakRef.current = elapsed; // so Continue doesn't reopen the reminder at the same second
      setPhase('paused');
      setShowBreak(true);
    }
  }, [elapsed, phase, limit, breakOn, leaveFullscreen]);

  // Leaving fullscreen (Esc, or the browser's own control) pauses the session.
  useEffect(() => {
    const onChange = () => {
      const fs = Boolean(document.fullscreenElement);
      setIsFullscreen(fs);
      if (!fs && phaseRef.current === 'running') setPhase('paused');
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  // The fallback overlay has no browser Esc handling, so add it; also stop the page scrolling behind it.
  useEffect(() => {
    if (!pseudoFullscreen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setPseudoFullscreen(false);
        if (phaseRef.current === 'running') setPhase('paused');
      }
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [pseudoFullscreen]);

  // Hide the controls (and cursor) after a few still seconds while running full screen.
  useEffect(() => {
    if (!immersive || phase !== 'running') {
      setControlsVisible(true);
      return undefined;
    }
    let timer;
    const wake = () => {
      setControlsVisible(true);
      clearTimeout(timer);
      timer = setTimeout(() => setControlsVisible(false), HIDE_CONTROLS_AFTER);
    };
    wake();
    const events = ['pointermove', 'pointerdown', 'keydown'];
    events.forEach((e) => window.addEventListener(e, wake));
    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, wake));
    };
  }, [immersive, phase]);

  // Keep the screen awake while running; otherwise a phone's screen timeout ends the session after a few seconds.
  useEffect(() => {
    if (phase !== 'running' || !navigator.wakeLock) return undefined;
    let lock = null;
    let released = false;
    const acquire = () =>
      navigator.wakeLock
        .request('screen')
        .then((l) => {
          if (released) l.release();
          else lock = l;
        })
        .catch(() => {});
    acquire();
    // The browser drops the lock when the tab is hidden; take it again when it comes back.
    const onVisible = () => document.visibilityState === 'visible' && acquire();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      released = true;
      document.removeEventListener('visibilitychange', onVisible);
      lock?.release().catch(() => {});
    };
  }, [phase]);

  // Ask before leaving the page mid-session.
  useEffect(() => {
    if (phase !== 'running') return undefined;
    const onBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [phase]);

  const goFullscreen = async () => {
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

  const start = () => {
    lastBreakRef.current = 0;
    setElapsed(0);
    setShowBreak(false);
    setPhase('running');
    goFullscreen();
  };

  const resume = () => {
    setShowBreak(false);
    setPhase('running');
    if (!isFullscreen && !pseudoFullscreen) goFullscreen();
  };

  const pause = () => setPhase('paused');

  const stop = () => {
    setShowBreak(false);
    setPhase('idle');
    setElapsed(0);
    leaveFullscreen();
    if (canvasRef.current) paint(canvasRef.current);
  };

  const exitFullscreen = () => {
    if (phase === 'running') setPhase('paused');
    leaveFullscreen();
  };

  const hideChrome = immersive && phase === 'running' && !controlsVisible && !showBreak;

  return (
    <main>
      <section className="mx-auto max-w-[1000px] px-5 pt-16 text-center sm:px-7">
        <h1 className="text-[40px] font-semibold leading-[1.04] tracking-display sm:text-[64px]">
          Pixel refresh for OLED image retention
        </h1>
        <p className="mx-auto mt-4 max-w-[560px] text-lg text-dim sm:text-[19px]">
          Fills your screen with changing random colors to help a temporary ghost image fade. It can&apos;t reverse true
          burn-in;{' '}
          <Link to="/guides/can-oled-burn-in-be-fixed" className="link">
            here&apos;s what can
          </Link>
          .
        </p>
      </section>

      <section aria-label="Fix tool" className="relative mx-auto mt-14 max-w-[1000px] px-5 sm:px-7">
        <div aria-hidden="true" className="screen-glow absolute inset-x-[10%] top-[4%] h-[60%]" />
        <div className="relative overflow-hidden rounded-3xl border border-line bg-panel">
          <div
            id="fix-tool-container"
            ref={containerRef}
            className={`${immersive ? 'fixed inset-0 z-50' : 'relative h-[300px] sm:h-auto sm:aspect-[16/7]'} bg-black ${
              hideChrome ? 'cursor-none' : ''
            }`}
          >
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full ${phase === 'running' || immersive ? '' : 'opacity-40'}`}
            />

            {phase === 'idle' && (
              <span className="absolute left-5 top-5 rounded-full bg-black/85 px-3 py-1 text-[13px] text-[#cfd3da]">
                Preview
              </span>
            )}

            {/* Paused or finished, inside the page */}
            {!immersive && (phase === 'paused' || phase === 'done') && !showBreak && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/70 px-6 text-center">
                {phase === 'paused' ? (
                  <>
                    <p className="text-2xl font-semibold tracking-heading text-white">Paused at {formatTime(elapsed)}</p>
                    <div className="flex flex-wrap justify-center gap-3">
                      <button type="button" onClick={resume} className="btn btn-primary btn-sm">
                        <Play aria-hidden="true" className="h-4 w-4" /> Resume
                      </button>
                      <button type="button" onClick={stop} className="btn btn-secondary btn-sm">
                        Stop
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-2xl font-semibold tracking-heading text-white">Session complete</p>
                    <p className="max-w-[380px] text-dim">
                      The refresh ran for {minutes} minutes. Scan your screen to see what changed.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                      <Link to="/scan" className="btn btn-primary btn-sm">
                        Scan your screen
                      </Link>
                      <button type="button" onClick={start} className="btn btn-secondary btn-sm">
                        Run again
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Session controls, full screen */}
            {immersive && (
              <div
                className={`absolute inset-x-0 bottom-0 flex justify-center px-4 pb-[max(24px,env(safe-area-inset-bottom))] transition-opacity duration-200 ease-out ${
                  hideChrome ? 'pointer-events-none opacity-0' : 'opacity-100'
                }`}
              >
                <div className="flex items-center gap-0.5 rounded-full bg-black/90 py-1.5 pl-4 pr-1.5 ring-1 ring-white/10 sm:gap-1 sm:pl-5">
                  <span className="mr-2 whitespace-nowrap text-sm tabular-nums text-fg">
                    {phase === 'paused' ? <span className="hidden sm:inline">Paused, </span> : null}
                    <strong className="font-semibold text-white">{formatTime(elapsed)}</strong>
                    {limit ? <span className="text-dim"> of {formatTime(limit)}</span> : null}
                  </span>
                  {phase === 'running' ? (
                    <HudButton onClick={pause}>
                      <Pause aria-hidden="true" className="h-4 w-4" /> Pause
                    </HudButton>
                  ) : (
                    <HudButton onClick={resume}>
                      <Play aria-hidden="true" className="h-4 w-4" /> Resume
                    </HudButton>
                  )}
                  <HudButton onClick={stop} label="Stop">
                    <Square aria-hidden="true" className="h-4 w-4" />
                    <span className="hidden sm:inline">Stop</span>
                  </HudButton>
                  <HudButton onClick={exitFullscreen} label="Exit fullscreen">
                    <Minimize2 aria-hidden="true" className="h-4 w-4" />
                  </HudButton>
                </div>
              </div>
            )}

            {showBreak && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/85 px-5">
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="break-title"
                  className="w-full max-w-[400px] rounded-3xl border border-line bg-panel p-8 text-center"
                >
                  <h2 id="break-title" className="text-2xl font-semibold tracking-heading">
                    Time for a break
                  </h2>
                  <p className="mt-3 text-dim">
                    You&apos;ve been running the refresh for {formatTime(elapsed)}. Give your eyes and your device a short
                    rest, then carry on.
                  </p>
                  <div className="mt-7 flex justify-center gap-3">
                    {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
                    <button type="button" autoFocus onClick={resume} className="btn btn-primary btn-sm">
                      Continue
                    </button>
                    <button type="button" onClick={stop} className="btn btn-secondary btn-sm">
                      Stop
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-8 p-6 sm:p-8">
            <div className="flex flex-wrap gap-x-10 gap-y-6">
              <div>
                <p id="fix-duration" className="text-sm text-dim">
                  Session length
                </p>
                <div
                  role="group"
                  aria-labelledby="fix-duration"
                  className="mt-2.5 grid grid-cols-3 gap-1 rounded-full border border-line-strong p-1"
                >
                  {DURATIONS.map((d) => {
                    const on = minutes === d.minutes;
                    return (
                      <button
                        key={d.label}
                        type="button"
                        aria-pressed={on}
                        disabled={sessionActive}
                        onClick={() => setMinutes(d.minutes)}
                        className={`h-10 whitespace-nowrap rounded-full px-2 text-sm font-medium sm:min-w-[76px] sm:px-3.5 sm:text-[15px] transition-colors duration-150 disabled:cursor-not-allowed ${
                          on ? 'bg-fg text-black' : 'text-[#cfd3da] hover:text-white disabled:opacity-50'
                        }`}
                      >
                        {d.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <p id="fix-break" className="text-sm text-dim">
                  Break reminder every 30 min
                </p>
                <div className="mt-2.5 flex h-[50px] items-center gap-3">
                  <Switch checked={breakOn} onChange={setBreakOn} labelledBy="fix-break" />
                  <span className="text-[15px]">{breakOn ? 'On' : 'Off'}</span>
                </div>
              </div>
            </div>

            <div className="w-full sm:w-auto sm:min-w-[300px]">
              {phase === 'paused' ? (
                <button type="button" onClick={resume} className="btn btn-primary h-[58px] w-full text-lg">
                  <Play aria-hidden="true" className="h-4 w-4" /> Resume
                </button>
              ) : (
                <button
                  type="button"
                  onClick={start}
                  disabled={phase === 'running'}
                  className="btn btn-primary h-[58px] w-full text-lg shadow-[0_0_40px_rgba(207,227,255,0.25)]"
                >
                  <Play aria-hidden="true" className="h-4 w-4 fill-current" /> Start refresh
                </button>
              )}
              <p className="mt-2.5 text-center text-[13px] text-dim">
                Opens fullscreen. Move the mouse or tap to show the controls. Esc pauses.
              </p>
            </div>
          </div>

          <WarningNote className="mx-6 mb-6 sm:mx-8 sm:mb-8" />
        </div>
      </section>

      <section aria-labelledby="fix-see" className="mx-auto max-w-[1000px] px-5 pt-32 text-center sm:px-7">
        <h2 id="fix-see" className="text-[28px] font-semibold tracking-heading sm:text-[38px]">
          What you&apos;ll see
        </h2>
        <p className="mx-auto mt-3 max-w-[520px] text-dim">
          Moving color noise fills the whole screen. A small bar with the time fades out after a few seconds and comes
          back when you move the mouse or tap.
        </p>
        <figure
          role="img"
          aria-label="A running fullscreen session: color noise fills the screen, with a small control bar showing the elapsed time and buttons to pause, stop and exit fullscreen"
          className="mx-auto mt-10 max-w-[720px] rounded-[18px] border border-[#23262c] bg-raised p-2.5"
        >
          <div className="relative aspect-video overflow-hidden rounded-[10px] bg-black">
            <StaticNoise id="fix-see-noise" seed={27} frequency={0.85} className="absolute inset-0 h-full w-full" />
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-black/90 py-1.5 pl-4 pr-2 text-[13px]">
              <span className="mr-2 tabular-nums">
                <span className="mock-elapsed font-semibold" /> <span className="mock-total text-dim" />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#22252b] px-2.5 py-1">
                <Pause aria-hidden="true" className="h-3 w-3" /> <span className="mock-pause" />
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1">
                <Square aria-hidden="true" className="h-3 w-3" /> <span className="mock-stop" />
              </span>
              <span className="inline-flex items-center px-2 py-1">
                <Minimize2 aria-hidden="true" className="h-3 w-3" />
              </span>
            </div>
          </div>
        </figure>
      </section>

      <section aria-labelledby="fix-tips" className="mx-auto max-w-[1000px] px-5 pt-32 sm:px-7">
        <h2 id="fix-tips" className="text-center text-[28px] font-semibold tracking-heading sm:text-[38px]">
          For the best result
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {tips.map((t) => (
            <div key={t.title} className="rounded-[18px] border border-line bg-panel p-6">
              <h3 className="text-[17px] font-semibold">{t.title}</h3>
              <p className="mt-2 text-[15px] text-dim">
                {t.desc}{' '}
                {t.link && (
                  <Link to="/scan" className="link">
                    Open the scanner
                  </Link>
                )}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="fix-how" className="mx-auto max-w-[1000px] px-5 pt-32 sm:px-7">
        <h2 id="fix-how" className="text-[28px] font-semibold tracking-heading sm:text-[38px]">
          How it works
        </h2>
        <dl className="mt-8 grid gap-x-12 gap-y-8 border-t border-line pt-8 md:grid-cols-2">
          {howItWorks.map(({ q, a }) => (
            <div key={q}>
              <dt className="font-medium text-white">{q}</dt>
              <dd className="mt-2 text-[15px] text-dim">{a}</dd>
            </div>
          ))}
        </dl>
        <PlayStoreButton variant="secondary" className="mt-10" />
      </section>

      {/* Ad below the "How it works" text, far from the tool and its buttons. It stays mounted
          while the tool is full screen (covered by it), so going full screen never requests a
          new ad on the same page view. */}
      <AdSlot slot={AD_SLOTS.fixBelowContent} className="mx-auto max-w-[1000px] px-5 pt-20 sm:px-7" />
    </main>
  );
};

export default Fix;
