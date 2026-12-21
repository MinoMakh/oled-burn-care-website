import React from 'react';
import { Link } from 'react-router-dom';

const Body = ({ ad }) => (
  <>
    <p>
      Burn-in almost never shows up in a listing photo. Bright, busy pictures hide it, and so does a quick look at a home
      screen in a well-lit shop. It shows on plain, full-screen colors, which is why a five-minute test with the right
      images, at the right brightness, catches most cases before you pay. This guide covers phones, then TVs and
      monitors.
    </p>

    <h2 id="prepare">Before you go</h2>
    <ul>
      <li>
        <strong>Know how to show solid colors.</strong> On a phone, open <Link to="/scan">oledburncare.com/scan</Link>{' '}
        in its browser; it fills the screen with gray, white and other test colors and needs nothing installed. For a TV
        or monitor, put a few full-screen solid-color images (mid gray, white, red, green, blue) on a USB stick, or plan
        to open the same page in the TV’s browser or from a laptop over HDMI.
      </li>
      <li>
        <strong>Ask about use.</strong> How old is it, and what was it used for? Navigation on a car mount, a phone
        used as a shop or delivery terminal, a TV that ran news channels all day, a monitor used for one game for
        thousands of hours, or any ex-display unit from a shop floor, all deserve a careful look.
      </li>
      <li>
        <strong>Ask the seller not to switch it on just before you arrive with a static screen showing.</strong> Fresh
        image retention can look like burn-in and make the test inconclusive.
      </li>
    </ul>

    <h2 id="phone">Checking a phone</h2>
    <ol>
      <li>
        <strong>Turn off tint and filter modes.</strong> Night Shift, night light, eye comfort and blue-light filters
        tint the whole screen and hide color shifts. Find them in the display settings or quick settings.
      </li>
      <li>
        <strong>Turn brightness up high for the test.</strong> Burn-in is easiest to see at high brightness. A few
        minutes will not harm the screen; turn it back down afterwards.
      </li>
      <li>
        <strong>Open the scanner full screen and start on gray.</strong> Look at the top edge for a status bar outline
        (clock, battery, signal icons), the bottom edge for navigation buttons or a gesture bar, and about a third of the
        way up for a straight horizontal line where the top of the keyboard sits.
      </li>
      <li>
        <strong>Switch to white, then red and green.</strong> White shows color tints, such as a yellowish or pinkish
        band. Red and green show whether one subpixel color has worn more in one area.
      </li>
      <li>
        <strong>Tilt the phone.</strong> Some faint shapes only appear at an angle. Compare the affected area with the
        rest of the screen, not with your memory of a new phone.
      </li>
      <li>
        <strong>Check for an always-on display shape.</strong> If the phone has one, look in the area where its clock
        normally sits.
      </li>
    </ol>

    <h3>Check whether the screen has been replaced</h3>
    <p>
      A replacement screen is not a problem in itself, but a non-original one can have worse brightness, color or touch
      response, and some replacement screens for OLED phones are cheaper LCD panels.
    </p>
    <ul>
      <li>
        <strong>iPhone:</strong> Settings › General › About shows a Parts and Service History section if parts have been
        replaced. A display marked Unknown may have been replaced with a non-genuine part, or may not be working as expected.
      </li>
      <li>
        <strong>Any phone:</strong> in a dark room, open a fully black image at full brightness. An OLED screen stays
        completely black; an LCD replacement glows gray, often brighter at the edges.
      </li>
      <li>
        <strong>Samsung Galaxy:</strong> the Samsung Members app (Support › Phone diagnostics), or Settings › Device care › Diagnostics,
        tests the touch screen and other hardware.
      </li>
    </ul>

    {ad}

    <h2 id="tv">Checking a TV or monitor</h2>
    <ol>
      <li>
        <strong>Reset to a normal picture mode.</strong> Use Standard or a similar mode with brightness at a normal
        level, and turn off any energy saving mode that dims the picture.
      </li>
      <li>
        <strong>Show full-screen gray first, then white, red, green and blue.</strong> Many TVs also have a built-in picture test: on recent Samsung sets, Settings › All Settings › Support › Device
        Care › Self Diagnosis › Picture Test; on recent LG sets, Settings › All Settings › Support › Screen
        Self-Diagnosis.
      </li>
      <li>
        <strong>Look at the typical spots.</strong> Top corners for channel logos; a horizontal band at the bottom for
        news tickers or subtitles; the left or bottom edges of a monitor for a taskbar or dock; the bottom corners for a
        game’s health bar or minimap.
      </li>
      <li>
        <strong>Look for letterbox lines.</strong> A TV that showed a lot of widescreen films can have faint horizontal
        lines where the black bars began, because the area inside the bars has aged more than the bars themselves. These
        are usually mild and only visible on test colors.
      </li>
      <li>
        <strong>Watch some varied content too.</strong> Burn-in visible only on a test color may never bother you.
        Burn-in you can see during a normal film scene with a light background will.
      </li>
    </ol>
    <p>
      Faint, even variations across the whole screen, slight vertical banding on very dark gray, and a grainy texture
      at very low brightness are panel uniformity traits rather than burn-in. They do not follow the shape of any
      interface element.
    </p>

    <h3>Ask about the refresh cycles and the paperwork</h3>
    <ul>
      <li>
        Ask whether the TV or monitor was usually turned off with the remote or power button, or at the wall. A set that
        was always unplugged after use has skipped its automatic compensation cycles. The{' '}
        <Link to="/guides/oled-tv-burn-in-settings">OLED TV guide</Link> explains why that matters.
      </li>
      <li>
        If you see a faint shape, ask the seller whether a manual panel refresh has been run. Running one once may reduce
        it; if it has already been run, what you see is probably what you get.
      </li>
      <li>
        Ask for the original receipt. Some warranties transfer to a new owner and some cover only the original buyer: LG and Samsung TV warranties in
        the US are for the original purchaser only, while Dell lets you transfer a monitor’s warranty through its
        ownership-transfer process; a
        burn-in warranty on a recent OLED monitor can be worth a lot, as described in the{' '}
        <Link to="/guides/oled-monitor-burn-in">monitor guide</Link>.
      </li>
    </ul>

    <h2 id="decide">Deciding what it is worth</h2>
    <p>
      Burn-in does not reverse, so price it as permanent. Some practical lines:
    </p>
    <ul>
      <li>
        <strong>Visible only on a gray test screen, at high brightness:</strong> mild. Many people never notice it in
        normal use. It is a fair reason to ask for a lower price.
      </li>
      <li>
        <strong>Visible on white web pages or bright scenes:</strong> it will bother you daily. Factor in the cost of an
        official screen or panel replacement, or walk away.
      </li>
      <li>
        <strong>Uncertain, because the seller had a static screen showing:</strong> ask to check again later, or run the
        two-day test from <Link to="/guides/burn-in-vs-image-retention">Burn-in or image retention?</Link> if you can
        return the device.
      </li>
    </ul>
    <p>
      If you do buy a device with mild burn-in, set it up so it does not get worse: the{' '}
      <Link to="/guides/samsung-galaxy-burn-in">Samsung Galaxy</Link> and{' '}
      <Link to="/guides/pixel-iphone-burn-in">Pixel and iPhone</Link> guides list the settings that matter, and{' '}
      <Link to="/guides/can-oled-burn-in-be-fixed">Can OLED burn-in be fixed?</Link> explains what can and cannot be
      done about what is already there.
    </p>
  </>
);

const guide = {
  slug: 'check-used-oled-for-burn-in',
  title: 'How to check a used phone or TV for burn-in before you buy it',
  shortTitle: 'Check a used phone or TV',
  metaTitle: 'How to Check a Used OLED Phone or TV for Burn-in Before Buying | OLED Burn Care',
  description:
    'A five-minute test for spotting burn-in on a second-hand OLED phone, TV or monitor: which colors to show, where to look, how to spot a replaced screen, and what it is worth.',
  summary: 'A five-minute test, where to look, replaced screens, and pricing it in.',
  published: '2026-12-21',
  updated: '2026-12-21',
  related: ['burn-in-vs-image-retention', 'pixel-iphone-burn-in', 'oled-tv-burn-in-settings'],
  Body,
};

export default guide;
