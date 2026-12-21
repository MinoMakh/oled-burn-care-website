import React from 'react';
import { Link } from 'react-router-dom';

const Body = ({ ad }) => (
  <>
    <p>
      A faint shape that stays on an OLED screen after the picture changes is one of two things. <strong>Image
      retention</strong> is temporary and fades with normal use. <strong>Burn-in</strong> is permanent: parts of the panel
      have aged faster than the rest and now give out less light. They look alike on the day you notice them, and they
      need completely different responses, so it is worth spending a couple of days finding out which one you have.
    </p>

    <h2 id="image-retention">What image retention is</h2>
    <p>
      After a high-contrast image has been on screen for a while, the pixels that drew it can briefly behave a little
      differently from their neighbors: charge and heat in the display’s materials and driving transistors take time to
      settle. The result is a faint afterimage, often of a keyboard, a clock or a bright app header, that shows up when you
      switch to a plain background.
    </p>
    <p>
      Retention is a normal, expected property of OLED panels. Apple’s own support page for its iPhone displays describes
      faint image persistence as expected behavior that disappears after a few minutes of normal use.
      It usually fades within minutes to a few hours, faster if the screen shows varied, moving content or is simply
      turned off.
    </p>

    <h2 id="burn-in">What burn-in is</h2>
    <p>
      Every OLED subpixel is a tiny light source made of organic material, and that material slowly loses efficiency the
      more light it produces. If one part of the screen spends thousands of hours drawing the same bright shape, such as a
      white status bar, navigation buttons, a channel logo or a game’s health bar, those subpixels wear at a different rate
      from the rest. Eventually they cannot produce the same brightness for the same signal, and the difference shows up as
      a permanent shadow or tint.
    </p>
    <p>
      Because the red, green and blue subpixels wear at different rates, burn-in is often visible as a color shift rather
      than a plain dark shape: a pinkish, greenish or yellowish patch on a gray screen. Which color fades first depends on
      the panel design.
    </p>

    <h2 id="test">A two-day test to tell them apart</h2>
    <p>
      The only reliable difference between the two is time. This procedure compares the same screen before and after a
      rest period, under the same conditions, so you are not relying on memory.
    </p>
    <ol>
      <li>
        <strong>Prepare the screen.</strong> Turn off night light, blue-light filters and “eye comfort” modes, which tint
        the whole screen and hide color shifts. Set brightness to the level you normally use, and dim the room.
      </li>
      <li>
        <strong>Show a full-screen test color.</strong> Open the <Link to="/scan">burn-in scanner</Link> and start with
        mid gray, then white. Gray shows dark shapes best; white shows color tints. Red and green help identify which
        subpixel color has worn.
      </li>
      <li>
        <strong>Look straight on, then at an angle.</strong> Check the edges first: status bar, navigation bar, the top
        edge of where the keyboard sits, and any corner that shows a logo or clock.
      </li>
      <li>
        <strong>Take a reference photo.</strong> Use another phone’s camera, with the test color filling the screen. If
        your camera app lets you lock exposure, do it. Note the brightness level you used.
      </li>
      <li>
        <strong>Rest the screen.</strong> Lock the phone or put the TV or monitor into standby for a few hours. Then use
        it normally, with varied content, for a day or two. On TVs and monitors, leave the set plugged in so its
        automatic compensation cycle can run while it is off (see the <Link to="/guides/oled-tv-burn-in-settings">TV
        guide</Link>).
      </li>
      <li>
        <strong>Repeat the test exactly.</strong> Same color, same brightness, same room, a new photo from the same
        angle. Compare the two photos side by side.
      </li>
    </ol>
    <p>
      If the shape has faded noticeably or gone, it was image retention. If it looks the same after two or three days of
      normal use, it is burn-in. A shape that faded partly but left an outline is usually both: retention on top of
      mild burn-in.
    </p>

    {ad}

    <h2 id="patterns">What the shape tells you</h2>
    <p>
      The outline usually points straight at its cause, which also tells you which setting to change so it does not get
      worse.
    </p>
    <div className="table-wrap">
    <table>
      <thead>
        <tr>
          <th scope="col">Where you see it</th>
          <th scope="col">Likely source</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Thin band along the top edge, with clock and icon shapes</td>
          <td>The phone’s status bar, shown in almost every app</td>
        </tr>
        <tr>
          <td>Three small shapes or a short bar at the bottom</td>
          <td>Button navigation, or the gesture hint bar</td>
        </tr>
        <tr>
          <td>Horizontal line about a third of the way up</td>
          <td>The top edge of the on-screen keyboard</td>
        </tr>
        <tr>
          <td>Small shape in a TV’s corner</td>
          <td>A broadcaster’s channel logo or a sports score box</td>
        </tr>
        <tr>
          <td>Band across the bottom of a TV</td>
          <td>News tickers or subtitles at high brightness</td>
        </tr>
        <tr>
          <td>Bars, a minimap or a crosshair</td>
          <td>A game’s HUD, played for many hours</td>
        </tr>
        <tr>
          <td>Strip along the bottom or side of a monitor</td>
          <td>The desktop taskbar or dock</td>
        </tr>
      </tbody>
    </table>
    </div>

    <h2 id="lookalikes">Things that look like burn-in but are not</h2>
    <p>Several other display faults show up on the same test screens. None of them changes with rest, so rule them out first.</p>
    <ul>
      <li>
        <strong>Uniformity variation.</strong> Faint clouding, vertical bands or a slightly darker edge on a dark gray
        screen, present since the device was new. It does not follow the shape of any interface element.
      </li>
      <li>
        <strong>Low-brightness tint.</strong> Some panels show a grainy texture or a green or pink cast at very low
        brightness. It covers large areas evenly and disappears at higher brightness.
      </li>
      <li>
        <strong>Software bugs.</strong> Updates have occasionally caused retention that a later update fixed; Apple’s
        iOS 17.1 release notes, for example, mention a fix for display image persistence. Install pending updates before
        you conclude anything.
      </li>
      <li>
        <strong>Physical damage.</strong> Pressure marks, a lifting screen protector or adhesive residue look like
        patches, but they are visible on a switched-off screen under a light, and they do not match any interface shape.
      </li>
      <li>
        <strong>Replacement screens.</strong> A non-original panel can have uneven brightness or a different color
        tone from day one. On an iPhone, Settings › General › About lists the display under Parts and Service History if
        it has been replaced.
      </li>
    </ul>

    <h2 id="next-steps">What to do once you know</h2>
    <p>
      <strong>If it is image retention,</strong> nothing is damaged. Use the screen normally and it will fade. If you want
      to speed it up, show varied full-screen content for 15 to 30 minutes, such as a video or our{' '}
      <Link to="/fix">pixel refresh tool</Link>, at your normal brightness. Then deal with the cause: retention that keeps
      coming back in the same place is a warning that the same pixels are being worked hard every day.
    </p>
    <p>
      <strong>If it is burn-in,</strong> exercising the screen will not remove it, and running bright patterns for hours
      only adds wear to the rest of the panel. The realistic options are the display’s own compensation cycle (on TVs and
      monitors), living with it while stopping it from getting worse, or a new panel. The guide{' '}
      <Link to="/guides/can-oled-burn-in-be-fixed">Can OLED burn-in be fixed?</Link> goes through each of these and what
      they cost.
    </p>
    <p>
      Either way, the settings guides for <Link to="/guides/samsung-galaxy-burn-in">Samsung Galaxy phones</Link>,{' '}
      <Link to="/guides/pixel-iphone-burn-in">Google Pixel and iPhone</Link>,{' '}
      <Link to="/guides/oled-tv-burn-in-settings">OLED TVs</Link> and{' '}
      <Link to="/guides/oled-monitor-burn-in">OLED monitors</Link> show which changes reduce wear on the areas that are
      already affected.
    </p>
  </>
);

const guide = {
  slug: 'burn-in-vs-image-retention',
  title: 'Burn-in or image retention? How to tell which one you have',
  shortTitle: 'Burn-in or image retention?',
  metaTitle: 'Burn-in vs Image Retention: How to Tell Which You Have | OLED Burn Care',
  description:
    'Image retention fades; burn-in does not. A simple two-day test, what the shape of the ghost tells you, and the display faults that only look like burn-in.',
  summary: 'A two-day test, what the shape of the ghost means, and common lookalikes.',
  published: '2026-12-21',
  updated: '2026-12-21',
  related: ['can-oled-burn-in-be-fixed', 'check-used-oled-for-burn-in', 'samsung-galaxy-burn-in'],
  Body,
};

export default guide;
