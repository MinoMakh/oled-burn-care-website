/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  // `hover:` only applies on devices that can really hover (mouse, trackpad),
  // so a tap on a phone never leaves a hover state stuck on.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        ink: '#000000', // page background: true black, pixels off
        panel: '#08090b', // cards and tool surfaces
        raised: '#0e0f12', // device bezels, inputs
        line: '#1c1e23', // hairlines
        'line-strong': '#2a2d33', // control outlines
        fg: '#eef1f6', // body text
        dim: '#9da3ad', // secondary text
        faint: '#8a909a', // captions
        glow: '#cfe3ff', // the one accent: screen light
        warn: {
          bg: '#1a1408',
          line: '#3d2f12',
          fg: '#f1dcae',
          icon: '#f0b44c',
        },
      },
      fontFamily: {
        sans: ['Onest', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
      letterSpacing: {
        display: '-0.04em',
        heading: '-0.03em',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
      maxWidth: {
        page: '1200px',
        prose: '720px',
      },
    },
  },
  plugins: [],
};
