import React from 'react';
import { Link } from 'react-router-dom';
import { PLAY_STORE_URL } from '../components/PlayStoreButton';

const Body = ({ ad }) => (
  <>
    <p>
      Samsung uses AMOLED panels in its Galaxy S, Z and Note phones and in most Galaxy A models, so almost every Galaxy
      owner has a screen that can burn in. The cheapest A0x models, such as the Galaxy A06 and A07, still use LCD.{' '}
      The risk is lower than it was on early models, but the pattern has not changed: the same bright element in the same
      place, for hours a day, at high brightness. The settings below remove or reduce the usual culprits. Menu names are
      from recent versions of One UI and can differ slightly on older phones.
    </p>

    <h2 id="where">Where burn-in shows on Galaxy phones</h2>
    <p>
      The common spots are the status bar along the top edge, the three-button navigation bar at the bottom, the top
      edge of the keyboard, and the Always On Display clock. Long navigation sessions are a classic cause too: a map app’s
      bright top banner, on a phone in a car mount, in sunshine, with maximum brightness and the phone warm from charging,
      combines nearly every factor that speeds up wear.
    </p>
    <p>
      To check your own phone, open our <Link to="/scan">burn-in scanner</Link> in the browser, make it full screen,
      and look at those areas on gray and white.
    </p>

    <h2 id="settings">Settings to change</h2>

    <h3>1. Switch to swipe gestures</h3>
    <p>
      <strong>Settings › Display › Navigation bar › Swipe gestures.</strong> The three navigation buttons are on screen
      in nearly every app, so they are one of the most common burn-in shapes. Gestures remove them. The thin gesture hint
      bar that replaces them is smaller, but it is still static; in the same menu you can turn off the gesture hint
      entirely once you are used to swiping.
    </p>

    <h3>2. Turn on dark mode</h3>
    <p>
      <strong>Settings › Display › Dark.</strong> A black OLED pixel is switched off and does not age. Dark mode makes
      the status bar, the keyboard, the settings screens and many apps mostly black, which takes a lot of daily work off
      exactly the areas that burn in first. You can schedule it from sunset to sunrise, but full-time dark mode does more.
    </p>

    <h3>3. Keep adaptive brightness on, and avoid maxing it out</h3>
    <p>
      <strong>Settings › Display › Adaptive brightness.</strong> Wear speeds up with brightness, so the single biggest
      factor you control is how bright the screen usually is. Adaptive brightness keeps it no brighter than the room
      needs. Avoid dragging the slider to the top for long periods indoors, and be aware that very high peak brightness
      outdoors works the panel hard.
    </p>

    <h3>4. Shorten the screen timeout</h3>
    <p>
      <strong>Settings › Display › Screen timeout.</strong> 30 seconds or 1 minute means a phone left on a desk turns
      its screen off rather than holding the lock screen or an open app for ten minutes. It also saves battery.
    </p>

    <h3>5. Limit the Always On Display</h3>
    <p>
      <strong>Settings › Lock screen and AOD › Always On Display.</strong> The AOD shows a small clock and icons at low
      brightness for hours a day, and Samsung says it repositions the image slightly over time to spread the wear.{' '}
      If you want to be careful, choose <strong>Tap to show</strong>, which shows it for a few seconds after a tap, or set
      a schedule so it is off while you sleep.
    </p>

    <h3>6. Check the edge panel handle and floating buttons</h3>
    <p>
      <strong>Settings › Display › Edge panels.</strong> The small handle on the side of the screen is there all the
      time. Make it smaller and more transparent in the handle settings, or turn edge panels off if you do not use them.
      The same applies to any floating button or bubble from other apps.
    </p>

    <h3>7. Keyboard and apps</h3>
    <p>
      Samsung Keyboard follows dark mode. If you use another keyboard, pick a dark theme in its own settings. For
      navigation, enable the map app’s night or dark mode and let the screen dim between turns where the app allows it.
    </p>

    {ad}

    <h2 id="already-burned">If you already have burn-in</h2>
    <p>
      First rule out image retention with the test in{' '}
      <Link to="/guides/burn-in-vs-image-retention">Burn-in or image retention?</Link>; a faint keyboard outline after a
      long chat often fades within a day. If the shape is still there after two or three days, the settings above will
      stop it from getting worse, and dark mode often makes a mild case invisible in daily use.
    </p>
    <p>
      Galaxy phones do not have a user-triggered compensation cycle like OLED TVs do, and color-cycling apps cannot
      restore worn pixels. The reasons are covered in{' '}
      <Link to="/guides/can-oled-burn-in-be-fixed">Can OLED burn-in be fixed?</Link>
    </p>

    <h2 id="warranty">What the Samsung warranty covers</h2>
    <p>
      Samsung does not publish a clear, global statement on whether burn-in is covered by its standard phone warranty.
      In Samsung’s own community forums, moderators have said screen burn is not covered by the standard warranty, while
      other owners report having it repaired under warranty after an inspection. In practice the outcome depends on your
      country, the phone’s age and what the service center finds.
    </p>
    <p>To give yourself the best chance:</p>
    <ul>
      <li>Photograph the burn-in on a full-screen gray and white test color, with the brightness level noted.</li>
      <li>Have the purchase date and proof of purchase ready.</li>
      <li>
        Contact Samsung support or an authorized service center and ask for an inspection and a written answer, rather
        than relying on a phone conversation.
      </li>
      <li>
        Check your consumer rights separately from the manufacturer warranty. In the EU and UK, for example, the seller
        is responsible for faults that existed at delivery, which can apply to unusually early burn-in. For the first
        months the law usually assumes such a fault was there from the start: one year in the EU, six months in the UK.
      </li>
      <li>
        If you have a Samsung Care+ or carrier insurance plan, read whether it lists burn-in or display defects.
      </li>
    </ul>
    <p>
      If you pay for a repair, use Samsung or an authorized repairer with original parts. On recent Galaxy S models the
      official replacement screen usually comes fitted to the phone’s frame, and on some models with the battery too, so
      quotes can be higher than you expect, and a cheap third-party panel can have worse brightness and color than the burned-in original.
    </p>

    <h2 id="checklist">Quick checklist</h2>
    <ul>
      <li>Swipe gestures on, gesture hint off if you can.</li>
      <li>Dark mode on, all day.</li>
      <li>Adaptive brightness on; no long sessions at maximum.</li>
      <li>Screen timeout 30 seconds to 1 minute.</li>
      <li>Always On Display on Tap to show, or scheduled.</li>
      <li>Edge panel handle small and transparent, or off.</li>
      <li>Dark themes in your keyboard and map apps.</li>
    </ul>
    <p>
      The free <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">OLED Burn Care Android app</a> adds one more layer on Galaxy phones: overlays that dim
      specific static areas such as the status bar, and a screen-off mode that blacks out the display while apps keep
      running.
    </p>
  </>
);

const guide = {
  slug: 'samsung-galaxy-burn-in',
  title: 'Samsung Galaxy burn-in: settings to change and what the warranty covers',
  shortTitle: 'Samsung Galaxy burn-in',
  metaTitle: 'Samsung Galaxy Burn-in: Settings to Change & Warranty | OLED Burn Care',
  description:
    'The One UI settings that cut burn-in risk on Galaxy phones (navigation, dark mode, brightness, Always On Display) and what to expect from Samsung’s warranty.',
  summary: 'Navigation, dark mode, brightness, Always On Display, and warranty claims.',
  published: '2026-12-21',
  updated: '2026-12-21',
  related: ['pixel-iphone-burn-in', 'burn-in-vs-image-retention', 'check-used-oled-for-burn-in'],
  Body,
};

export default guide;
