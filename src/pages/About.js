import React from 'react';
import { Link } from 'react-router-dom';
import PlayStoreButton from '../components/PlayStoreButton';

// /about: who runs the site, why, and exactly what the tools do and don't do. No ads on this page.
const About = () => (
  <main className="mx-auto max-w-prose px-5 pt-16 sm:px-7">
    <h1 className="text-[40px] font-semibold leading-[1.04] tracking-display sm:text-[60px]">About OLED Burn Care</h1>
    <p className="mt-5 text-lg text-dim sm:text-[19px]">
      A small, independent project that explains OLED burn-in plainly and offers a few free tools to check a screen.
    </p>

    <div className="article mt-10 border-t border-line pt-2">
      <h2 id="who">Who runs it</h2>
      <p>
        OLED Burn Care is built and run by an independent Android developer, the same person who makes the OLED Burn
        Care app on Google Play. There is no company or editorial team behind it. Questions, corrections and
        suggestions go straight to the developer at{' '}
        <a href="mailto:alimakhloufj.apps@gmail.com">alimakhloufj.apps@gmail.com</a>.
      </p>

      <h2 id="why">Why it exists</h2>
      <p>
        Most of what you find about OLED burn-in falls into two camps: alarming stories, and “burn-in fixer” videos
        that promise to repair a screen in an hour. Neither helps someone who has just noticed a faint shape on their
        phone and wants to know what it is and what to do.
      </p>
      <p>
        This site started as the web companion to the Android app and grew into the guides. The aim is to give the
        honest answer: what is temporary and what is permanent, what manufacturers’ own refresh cycles do, which
        settings slow wear down on each kind of device, and when a repair or a warranty claim is the only real option.
      </p>

      <h2 id="tools">How the tools work</h2>
      <h3>Burn-in scanner</h3>
      <p>
        The <Link to="/scan">scanner</Link> fills your screen with one solid color at a time: white, gray, navy, red,
        green, yellow, light blue and pink. Uniform color is the easiest background for spotting the darker or tinted
        shapes that burn-in leaves. You do the looking; the page does not analyze your screen or use your camera.
      </p>
      <h3>Pixel refresh</h3>
      <p>
        The <Link to="/fix">pixel refresh tool</Link> draws random colors into every pixel of a full-screen canvas,
        about as many times per second as your display refreshes, for the session length you choose. It can help
        temporary image retention fade faster, the same way varied, moving content does. It adds a small amount of
        ordinary wear to every pixel while it runs.
      </p>
      <p>
        Both tools run entirely in your browser. Nothing is uploaded, and they work without an account.
      </p>

      <h2 id="limits">What the tools can’t do</h2>
      <ul>
        <li>
          <strong>They can’t reverse burn-in.</strong> Burn-in is permanent wear in the organic material of the worn
          pixels. No web page or app can restore it. The pixel refresh tool is meant for image retention; against real
          burn-in, the most it can do is wear the rest of the screen toward the worn areas, which is why we don’t
          recommend long sessions for that. See{' '}
          <Link to="/guides/can-oled-burn-in-be-fixed">Can OLED burn-in be fixed?</Link>
        </li>
        <li>
          <strong>They can’t run your device’s own compensation cycle.</strong> TVs and monitors have built-in refresh
          routines that measure the panel and correct for wear. Only the device can run them; the{' '}
          <Link to="/guides/oled-tv-burn-in-settings">TV guide</Link> explains how and when.
        </li>
        <li>
          <strong>They can’t change your brightness or other settings.</strong> A web page has no access to them; the
          guides show where to find them on each device.
        </li>
        <li>
          <strong>They can’t diagnose for you.</strong> The scanner shows test colors; deciding whether a shape is burn-in,
          image retention or something else is up to you. The{' '}
          <Link to="/guides/burn-in-vs-image-retention">two-day test</Link> makes that decision reliable.
        </li>
      </ul>

      <h2 id="app">The Android app</h2>
      <p>
        The free OLED Burn Care app for Android does what a web page can’t: it draws overlays over specific areas of the
        screen, such as the status bar, to reduce wear while you use other apps, and it has a screen-off mode that blacks
        out the display while apps keep running. It also includes the scan and refresh tools.
      </p>
      <PlayStoreButton className="mt-2" />

      <h2 id="ads">How the site is funded</h2>
      <p>
        The tools and guides are free. The site shows ads from Google AdSense on some pages, and the app shows ads from
        Google AdMob. You can change your ad and cookie choices with the link at the bottom of every page, and the{' '}
        <Link to="/privacy-policy">privacy policy</Link> explains what data is involved.
      </p>

      <h2 id="contact">Corrections and contact</h2>
      <p>
        Device menus and warranty terms change often. If something in a guide is out of date or wrong for your device,
        please email <a href="mailto:alimakhloufj.apps@gmail.com">alimakhloufj.apps@gmail.com</a> or use the{' '}
        <Link to="/contact">contact form</Link>; corrections are welcome.
      </p>
    </div>
  </main>
);

export default About;
