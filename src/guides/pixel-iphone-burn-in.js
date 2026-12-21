import React from 'react';
import { Link } from 'react-router-dom';

const Body = ({ ad }) => (
  <>
    <p>
      Every Google Pixel phone and most iPhones since the iPhone X use OLED displays. Both companies build some
      protection in: pixel-level compensation, always-on modes that run dim and move their content, and automatic
      brightness. None of it makes burn-in impossible. The remaining risk comes from a handful of habits and settings,
      and most of them take a minute to change.
    </p>

    <h2 id="which-models">Which models are OLED</h2>
    <ul>
      <li>
        <strong>Google Pixel:</strong> all models use OLED panels.
      </li>
      <li>
        <strong>iPhone:</strong> iPhone X and later, except the iPhone XR, iPhone 11 and the iPhone SE models, which use
        LCD panels and cannot get OLED burn-in.
      </li>
    </ul>

    <h2 id="built-in">What is built in</h2>
    <p>
      Apple says its OLED iPhones monitor how much each pixel is used and calibrate the display to compensate, and that
      auto-brightness further reduces burn-in and image persistence. It also describes faint image persistence that fades
      after a few minutes as expected behavior, and reserves the word burn-in for extreme cases, such as the same
      high-contrast image shown continuously at high brightness for long periods.
    </p>
    <p>
      Google’s Pixel help page on protecting the screen gives the same warning: the same image left on screen for a long
      time at high brightness can affect colors or cause burn-in. Its advice: keep brightness at the default level or lower, use a
      screen timeout of two minutes or less, and let a hot phone cool down. It also advises against installing apps that
      promise to reduce burn-in. We agree: our own pixel refresh tool can help temporary image retention fade, but no app
      can undo burn-in.
    </p>
    <p>
      What neither phone offers is a compensation cycle you can run yourself, like the one on OLED TVs. Prevention is
      the main tool you have.
    </p>

    <h2 id="iphone-settings">iPhone: what to change</h2>

    <h3>Keep Auto-Brightness on</h3>
    <p>
      <strong>Settings › Accessibility › Display &amp; Text Size › Auto-Brightness.</strong> Apple moved this switch out
      of the main display settings, so many people turn it off once and forget. With it off, a screen set bright for
      sunlight stays bright indoors all evening.
    </p>

    <h3>Set a short Auto-Lock</h3>
    <p>
      <strong>Settings › Display &amp; Brightness › Auto-Lock.</strong> 30 seconds or 1 minute. A phone that stays awake
      on a desk is showing the same screen the whole time.
    </p>

    <h3>Use Dark appearance</h3>
    <p>
      <strong>Settings › Display &amp; Brightness › Dark.</strong> Black pixels on an OLED panel are off. The status bar,
      keyboard, Control Center and most system screens become mostly black, which is where most wear on an iPhone happens.
    </p>

    <h3>Decide about Always On and StandBy</h3>
    <p>
      On models with an always-on display (iPhone 14 Pro and later Pro models, plus iPhone 17 and iPhone Air), the lock screen stays visible at very low
      brightness and a low refresh rate. It is designed for this, and it switches off when the phone is face down or in a
      pocket, but it is still a static clock and widgets for many hours. You can turn it off under{' '}
      <strong>Settings › Display &amp; Brightness › Always On Display</strong>.
    </p>
    <p>
      StandBy, the full-screen clock and widgets shown when a locked iPhone charges on its side, deserves a closer look:
      on a nightstand it can show the same large clock for eight hours a night. On models with an always-on display, check that{' '}
      <strong>Settings › StandBy › Display</strong> is not set to Never, so the screen can turn off when no one is
      looking. Turn on Night Mode too, which shows StandBy dimmed in red in a dark room.
    </p>

    <h2 id="pixel-settings">Google Pixel: what to change</h2>

    <h3>Use gesture navigation</h3>
    <p>
      <strong>Settings › System › Navigation mode › Gesture navigation.</strong> This replaces the three navigation
      buttons, one of the most common burn-in shapes on any Android phone, with a thin gesture bar.
    </p>

    <h3>Turn on Dark theme and Adaptive brightness</h3>
    <p>
      Both are under <strong>Settings › Display &amp; touch</strong> (Display on older Android versions). Dark theme
      can follow a schedule, but leaving it on all day does more for the screen.
    </p>

    <h3>Shorten the screen timeout</h3>
    <p>
      <strong>Settings › Display &amp; touch › Screen timeout.</strong> 30 seconds or 1 minute. Pixel’s Screen attention feature,
      which keeps the screen on while you look at it, is fine to leave on: it only extends the timeout while you are
      actually using the phone.
    </p>

    <h3>Consider the always-on display</h3>
    <p>
      <strong>Settings › Display &amp; touch › Always-on display</strong> (on older Android versions, Display › Lock
      screen › Always show time and info). The Pixel always-on display is dim
      and mostly black, so its risk is low, but turning it off removes a clock that is otherwise lit around the clock.
    </p>

    {ad}

    <h2 id="both">Habits that matter on both</h2>
    <ul>
      <li>
        <strong>Navigation in the car.</strong> A phone on a mount, at full brightness in sunlight, charging and hot,
        showing the same map banner for hours, is the most common burn-in recipe. Use the map app’s dark mode, let the
        screen dim when the app allows it, and keep the phone out of direct sun.
      </li>
      <li>
        <strong>Heat.</strong> OLED materials age faster when warm. Gaming or video while fast charging keeps the panel
        hot and bright at the same time.
      </li>
      <li>
        <strong>Static apps on display.</strong> A phone used as a dashboard, a security camera viewer or a
        point-of-sale screen shows one layout all day. Lower its brightness and use an app setting that moves or dims the
        layout, if it has one.
      </li>
      <li>
        <strong>Keyboard-heavy use.</strong> A light keyboard theme is lit for hours in messaging apps. A dark keyboard
        theme helps; so does Dark appearance or Dark theme, which most keyboards follow.
      </li>
    </ul>

    <h2 id="already">If you think yours has burn-in</h2>
    <p>
      Install any pending system update first. Updates have caused and fixed image persistence before: Apple’s iOS 17.1
      update included a fix for an issue that could cause display image persistence.
      Then run the two-day test in <Link to="/guides/burn-in-vs-image-retention">Burn-in or image retention?</Link>{' '}
      using our <Link to="/scan">scanner</Link> in the phone’s browser.
    </p>
    <p>
      If it is burn-in, contact Apple or Google with photos of a gray test screen. Neither company publishes a clear
      policy on whether burn-in counts as a defect, so outcomes vary; ask for an inspection and a written answer, and
      check whether AppleCare+ or Google’s Pixel Care+ plan (Preferred Care in some
      countries) covers display defects.{' '}
      For what repair can and cannot achieve, see{' '}
      <Link to="/guides/can-oled-burn-in-be-fixed">Can OLED burn-in be fixed?</Link>
    </p>
    <p>
      Buying second-hand? The iPhone’s <strong>Settings › General › About</strong> screen shows Parts and Service
      History, including whether the display has been replaced. The full checklist is in{' '}
      <Link to="/guides/check-used-oled-for-burn-in">How to check a used phone or TV for burn-in</Link>.
    </p>
  </>
);

const guide = {
  slug: 'pixel-iphone-burn-in',
  title: 'Google Pixel and iPhone burn-in: built-in protections and what to change',
  shortTitle: 'Pixel and iPhone burn-in',
  metaTitle: 'Google Pixel & iPhone OLED Burn-in: Protections and Settings | OLED Burn Care',
  description:
    'What Apple and Google already do to limit OLED burn-in, and the settings worth changing on Pixel phones and iPhones: brightness, timeout, dark mode, always-on and StandBy.',
  summary: 'Built-in protections, and the brightness, always-on and StandBy settings to check.',
  published: '2026-12-21',
  updated: '2026-12-21',
  related: ['samsung-galaxy-burn-in', 'burn-in-vs-image-retention', 'check-used-oled-for-burn-in'],
  Body,
};

export default guide;
