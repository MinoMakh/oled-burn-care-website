import React from 'react';
import { Link } from 'react-router-dom';

const Body = ({ ad }) => (
  <>
    <p>
      Short answer: true burn-in cannot be reversed. You can make it less visible, at a cost, or you can replace the
      panel. What many “burn-in fix” videos and apps actually help with is image retention, which is temporary and would
      have faded anyway. If you are not sure which one you have, run the test in{' '}
      <Link to="/guides/burn-in-vs-image-retention">Burn-in or image retention?</Link> before trying anything here.
    </p>

    <h2 id="why">Why burn-in is permanent</h2>
    <p>
      An OLED subpixel makes light from a thin layer of organic material. Every hour it spends lit, especially at high
      brightness and high temperature, the material loses a little efficiency: the same electrical signal produces slightly
      less light than before. That loss is chemical. Nothing you show on the screen can give it back.
    </p>
    <p>
      Burn-in is the visible difference between pixels that have lost more and pixels that have lost less. Because the
      worn pixels cannot be restored, every remedy works the other way round: it changes the rest of the panel, or how the
      panel is driven, so that the difference is harder to see.
    </p>

    <h2 id="pixel-refresh-tools">What a pixel refresh tool does</h2>
    <p>
      Web pages and apps that flash random colors, including our <Link to="/fix">pixel refresh tool</Link>, light every
      subpixel at constantly changing levels. That has two effects, and only one of them is useful.
    </p>
    <ul>
      <li>
        <strong>Against image retention it can help.</strong> Retention is a short-term change in how recently used
        pixels behave. Varied, moving content lets them settle back to normal, and full-screen noise is about as varied as
        content gets. A 15 to 30 minute session at your usual brightness is enough; a film or a few hours of normal use
        does much the same job.
      </li>
      <li>
        <strong>Against burn-in it can only even out the look, by wearing everything else.</strong> If the worn pixels
        cannot get brighter, the only way to close the gap is for the unworn ones to age until they match. Hours of bright
        noise do exactly that, and they spend the whole panel’s remaining lifetime to do it. The result is a screen that
        is uniformly a little older, with the ghost slightly less obvious at best.
      </li>
    </ul>
    <p>
      For that reason we do not recommend long or maximum-brightness sessions as a burn-in treatment. Higher brightness
      makes both effects happen faster, including the wear. The same applies to tricks such as displaying an inverted
      image of the burned-in shape for hours: they deliberately age the surrounding pixels, are hard to get right, and
      easily leave a new outline behind.
    </p>

    <h2 id="compensation">What built-in compensation cycles do</h2>
    <p>
      OLED TVs and most OLED monitors track how much each area of the panel has been used and periodically measure the
      panel’s electrical behavior. A compensation cycle uses that data to adjust the signal each pixel receives, so worn
      pixels are driven a little harder and the image looks even again. This is the only remedy that targets the actual
      wear rather than adding more of it, and it is the one manufacturers design their panels around.
    </p>
    <p>There are usually two kinds:</p>
    <ul>
      <li>
        <strong>Short, automatic cycles</strong> run while the set is in standby after a few hours of use. LG says its
        TVs start one when you turn the TV off after more than four hours of cumulative viewing.
        {' '}
        Dell says the same pattern applies to its Alienware QD-OLED monitors, where the routine takes several minutes.
      </li>
      <li>
        <strong>Long, manual cycles</strong> usually take about an hour with the screen off. LG calls it Pixel Refresher or
        Pixel Cleaning, Sony calls it Panel refresh, and Samsung calls it Pixel Refresh in its Panel Care menu.
      </li>
    </ul>
    <p>
      The long cycle is not routine maintenance. It lets the TV drive worn pixels a little harder, and that reserve is limited, which is why Sony asks owners not to run Panel refresh more than once a year, warning that it can affect the
      panel’s usable life.
      {' '}
      Run it only when a ghost is still visible after a few days of normal viewing with the automatic cycles allowed to
      run, or when the set asks you to.
    </p>
    <p>
      The automatic cycles only work if the set gets the chance. Switching a TV or monitor off at the wall, at a power
      strip or with a smart plug straight after use stops them, and over months that can let wear build up that the set
      would otherwise have corrected. Turn it off with the remote or power button and leave it plugged in.
    </p>

    {ad}

    <h3>What about phones?</h3>
    <p>
      Phones do not offer a compensation cycle you can start yourself. Manufacturers do compensate in the background:
      Apple, for example, says its iPhone OLED displays monitor pixel usage to calibrate the display.
      {' '}
      On a phone, that leaves prevention and, for serious cases, a new screen.
    </p>

    <h2 id="replacement">Panel replacement</h2>
    <p>
      Replacing the display is the only complete fix, because it removes the worn panel. How sensible that is depends on
      the device:
    </p>
    <ul>
      <li>
        <strong>Phones:</strong> an official screen replacement is a routine repair. On many recent flagships the
        display is supplied as one assembly with the frame, which makes it more expensive than the glass alone. Ask for an
        original part; a cheap aftermarket panel can look worse than mild burn-in, and some replacements for OLED phones
        are LCDs that cannot show true black.
      </li>
      <li>
        <strong>TVs:</strong> the panel is most of what a TV costs, so outside warranty a replacement panel often costs
        close to a new set.
      </li>
      <li>
        <strong>Monitors:</strong> several brands now cover burn-in under warranty for two or three years, which makes
        a warranty claim the first thing to check. The <Link to="/guides/oled-monitor-burn-in">monitor guide</Link> lists
        what each brand says.
      </li>
    </ul>
    <p>
      Whether burn-in counts as a defect or as normal wear varies by manufacturer and country, and consumer law can
      matter as much as the warranty text. Photograph the problem on a gray test screen, keep your receipt, and ask the
      manufacturer for a written answer.
    </p>

    <h2 id="living-with-it">Living with mild burn-in</h2>
    <p>
      Burn-in that is only visible on a plain gray test screen often never shows during normal use. If yours is like
      that, the most useful thing to do is stop it from getting worse:
    </p>
    <ul>
      <li>Move or hide the element that caused it: gesture navigation instead of buttons, an auto-hiding taskbar.</li>
      <li>Lower everyday brightness a step; wear slows down at lower brightness.</li>
      <li>Use dark themes, so the affected area spends more time off.</li>
      <li>Use a wallpaper with texture or a dark background, which hides faint shapes better than flat light colors.</li>
      <li>Let TVs and monitors run their automatic cycles by leaving them plugged in.</li>
    </ul>

    <h2 id="decision">Which option, in order</h2>
    <ol>
      <li>Confirm it is burn-in, not image retention, with the two-day test.</li>
      <li>On a TV or monitor, leave it plugged in in standby and check again after a few days of use.</li>
      <li>If it is still visible, run the manufacturer’s long refresh cycle once.</li>
      <li>Check the warranty, and your local consumer rights, with photos and the purchase date ready.</li>
      <li>If it is not covered and it bothers you in normal use, compare an official panel replacement with replacing the device.</li>
      <li>Whatever you choose, change the settings that caused it so the new panel does not end up the same way.</li>
    </ol>
  </>
);

const guide = {
  slug: 'can-oled-burn-in-be-fixed',
  title: 'Can OLED burn-in be fixed? What actually works',
  shortTitle: 'Can burn-in be fixed?',
  metaTitle: 'Can OLED Burn-in Be Fixed? Pixel Refresh, Compensation & Replacement | OLED Burn Care',
  description:
    'What pixel refresh tools, built-in compensation cycles and panel replacement really do about OLED burn-in, why none of them reverses wear, and which to try first.',
  summary: 'What pixel refresh, compensation cycles and a new panel can and can’t do.',
  published: '2026-12-21',
  updated: '2026-12-21',
  related: ['burn-in-vs-image-retention', 'oled-tv-burn-in-settings', 'oled-monitor-burn-in'],
  Body,
};

export default guide;
