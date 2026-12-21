import React from 'react';
import { Link } from 'react-router-dom';

const Body = ({ ad }) => (
  <>
    <p>
      OLED TVs from LG, Sony and Samsung all ship with several burn-in protections switched on. Most owners never touch
      them, which is usually right. The problems start when a protection gets turned off because it was annoying, when a
      set is powered down in a way that stops its maintenance from running, or when a refresh cycle meant for rare use
      gets run as a routine. This guide explains what each feature does and when to step in.
    </p>
    <p>
      Menu names differ between brands, model years and regions, so treat the paths below as where to start looking,
      and check your TV’s manual for the exact wording.
    </p>

    <h2 id="what-burns">What burns into TVs</h2>
    <p>
      TV burn-in comes from content that keeps the same bright element in the same place for hundreds of hours: a news
      channel’s logo and ticker, a sports channel’s score box, a game’s HUD, a streaming app’s menu left open, or a TV
      used as a computer monitor with a taskbar. Varied films and shows, even many hours a day, spread wear evenly and are
      rarely a problem.
    </p>

    <h2 id="features">The protection features, brand by brand</h2>
    <div className="table-wrap">
    <table>
      <thead>
        <tr>
          <th scope="col">What it does</th>
          <th scope="col">LG</th>
          <th scope="col">Sony</th>
          <th scope="col">Samsung</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Moves the picture slightly</td>
          <td>Screen Shift</td>
          <td>Pixel shift</td>
          <td>Pixel Shift</td>
        </tr>
        <tr>
          <td>Dims static logos</td>
          <td>Adjust Logo Brightness</td>
          <td>Automatic</td>
          <td>Adjust Logo Brightness</td>
        </tr>
        <tr>
          <td>Long manual refresh</td>
          <td>Pixel Refresher / Pixel Cleaning</td>
          <td>Panel refresh</td>
          <td>Pixel Refresh</td>
        </tr>
        <tr>
          <td>Where to find it</td>
          <td>General › OLED Care › OLED Panel Care</td>
          <td>Display &amp; Sound › Expert panel settings</td>
          <td>General &amp; Privacy › Panel Care (on some models, Picture › Panel Care)</td>
        </tr>
      </tbody>
    </table>
    </div>

    <h3>Pixel shift</h3>
    <p>
      Every so often the whole picture moves by a few pixels. You will not notice it with normal content, but it softens
      the hard edges of static shapes, so wear is spread across a slightly wider area instead of a sharp outline. Leave it
      on. The only common reason to turn it off is using the TV as a PC monitor, where the edges of the desktop can be cut
      off by a pixel or two.
    </p>

    <h3>Logo dimming</h3>
    <p>
      The TV detects bright areas that have not changed for a while, such as a channel logo, and lowers their brightness.
      LG and Samsung let you choose the strength; Samsung offers Off, Low (the default) and High. The higher setting protects more, but it can occasionally dim parts of a
      game’s interface or a scoreboard you want to see. Low is a reasonable default; use High if you watch a lot of news or
      sports channels.
    </p>

    <h3>Screen savers and dimming</h3>
    <p>
      When the picture stops changing, for example on a paused film, the TV gradually lowers brightness and eventually
      shows a screen saver. Samsung notes that its OLED screen saver reduces brightness by up to 95% and cannot be
      disabled.
      {' '}
      Game consoles and streaming boxes have their own screen savers or dimming options. Keep them enabled; they cover
      the case where the TV cannot tell the picture is static, such as a game menu with a moving background.
    </p>

    {ad}

    <h2 id="refresh-cycles">Refresh cycles, and when to run them</h2>
    <p>
      All three brands compensate for wear by measuring the panel and adjusting how each pixel is driven. This happens
      in two ways.
    </p>
    <p>
      <strong>The short cycle runs on its own.</strong> LG says its TVs run one when switched off after more than four
      hours of cumulative viewing. It takes about 7 to 10 minutes, with the screen off.{' '}
      You do not need to do anything, except leave the TV plugged in.
    </p>
    <p>
      <strong>The long cycle is rare.</strong> It takes about an hour with the TV off, and lines may appear on the
      screen while it runs, which is normal. It is meant for one situation: image
      retention or burn-in that is still visible after a few days of normal viewing, with the short cycles allowed to run.
      Some sets also run it after a long period of use: after about 2,000 hours of viewing, LG sets show a notice and
      run it the next time you switch off.
    </p>
    <p>
      Do not run it as monthly maintenance. Sony asks owners not to run Panel refresh more than once a year because it
      can affect the panel’s usable life. The cycle measures wear so the TV can drive worn pixels a little harder, and that reserve is limited.
    </p>
    <p>For the manual cycle to finish:</p>
    <ul>
      <li>Start it from the menu and leave the TV off and plugged in until it completes.</li>
      <li>
        Do not turn the TV on or unplug it during the cycle; LG and Samsung both say this cancels the process.
      </li>
      <li>
        Sony notes the room should be between 10 °C and 40 °C, or the refresh may not complete.
      </li>
    </ul>

    <h2 id="power">Do not cut the power after watching</h2>
    <p>
      This is the most common mistake that stops the protections from working. A TV switched off with the remote stays
      in standby and runs its short cycle. A TV switched off at the wall, on a power strip with a switch, or with a smart
      plug on a schedule, loses power and skips it. Over months, that means wear the set would normally have corrected
      keeps adding up. If you use a smart plug to save standby power, schedule it to cut power only several hours after
      you normally stop watching.
    </p>

    <h2 id="settings">Picture settings that reduce wear</h2>
    <ul>
      <li>
        <strong>Avoid Vivid or Dynamic picture modes for everyday viewing.</strong> They push brightness and saturation
        to the maximum and are designed for bright shop floors. Standard, Cinema or Filmmaker modes look more accurate and
        work the panel less.
      </li>
      <li>
        <strong>Lower the OLED light or brightness setting in a dim room.</strong> Most rooms in the evening need far
        less than the maximum. Wear depends heavily on brightness.
      </li>
      <li>
        <strong>Turn the TV off rather than leaving a menu on screen.</strong> A paused game, a streaming home screen
        or a channel guide left for hours is exactly the static content the protections are fighting.
      </li>
      <li>
        <strong>For gaming,</strong> look for HUD opacity or HUD scale options in the game, and vary what you play.
        Tens of hours of one game with a bright fixed health bar is a known cause of burn-in.
      </li>
      <li>
        <strong>For PC use,</strong> auto-hide the taskbar, use a dark theme and let the display sleep after a few
        minutes. The <Link to="/guides/oled-monitor-burn-in">OLED monitor guide</Link> has the details.
      </li>
    </ul>

    <h2 id="warranty">Warranty</h2>
    <p>
      TV warranties differ by brand, model and country, and some manufacturers or retailers offer extended panel
      coverage on premium models. Before you buy, check whether the warranty mentions burn-in or image retention, and for
      how long. The standard LG and Samsung TV warranties in the US do not mention burn-in at all, and both cover only
      the original buyer.{' '}
      If you think you have burn-in, confirm it first with the test in{' '}
      <Link to="/guides/burn-in-vs-image-retention">Burn-in or image retention?</Link>, using full-screen gray and white.
      Our <Link to="/scan">scanner</Link> works in a TV’s web browser, or from a laptop connected over HDMI.
    </p>
  </>
);

const guide = {
  slug: 'oled-tv-burn-in-settings',
  title: 'LG, Sony and Samsung OLED TVs: pixel shift, logo dimming and refresh cycles',
  shortTitle: 'OLED TV burn-in settings',
  metaTitle: 'OLED TV Burn-in Settings: LG, Sony & Samsung Pixel Shift and Refresh | OLED Burn Care',
  description:
    'What pixel shift, logo dimming and panel refresh cycles do on LG, Sony and Samsung OLED TVs, when to run a manual refresh, and why cutting the power after watching is a mistake.',
  summary: 'Pixel shift, logo dimming, refresh cycles, and when to run them.',
  published: '2026-12-21',
  updated: '2026-12-21',
  related: ['can-oled-burn-in-be-fixed', 'oled-monitor-burn-in', 'check-used-oled-for-burn-in'],
  Body,
};

export default guide;
