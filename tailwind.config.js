/**
 * Colours are semantic roles backed by CSS variables (defined in
 * src/index.css), so one class works in both themes:
 *   light → "Sticker Sheet"  (sky, ink outlines, tomato / sunflower / mint)
 *   dark  → "Bubblegum Terminal" (plum, bubblegum / lemon / aqua)
 * Components should never need a dark: variant for colour.
 */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        band: token('band'),
        surface: token('surface'),
        raised: token('raised'),
        ink: token('ink'),
        muted: token('muted'),
        faint: token('faint'),
        line: token('line'),
        hair: token('hair'),
        // accent = the loud fill; accent-ink = accent that is safe as text
        // on bg/surface; accent-on = text placed on an accent fill.
        accent: { DEFAULT: token('accent'), ink: token('accent-ink'), on: token('on-accent') },
        pop: { DEFAULT: token('pop'), on: token('on-pop') },
        fresh: { DEFAULT: token('fresh'), on: token('on-fresh') },
      },
      borderColor: {
        DEFAULT: token('line'),
      },
      borderWidth: {
        // 2px ink outline in light, a softer 1.5px plum line in dark.
        sticker: 'var(--bw)',
      },
      boxShadow: {
        'sticker-sm': '2px 2px 0 0 rgb(var(--shadow))',
        sticker: '4px 4px 0 0 rgb(var(--shadow))',
        'sticker-lg': '7px 7px 0 0 rgb(var(--shadow))',
      },
      fontFamily: {
        // Chunky display for headings, DM Sans for prose, mono for every
        // "code" surface (nav, buttons, labels, tags), Caveat for scribbles.
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        hand: ['Caveat', '"Comic Sans MS"', 'cursive'],
      },
      letterSpacing: {
        label: '0.14em',
      },
      maxWidth: {
        page: '72rem',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
        bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        blink: {
          '50%': { opacity: '0' },
        },
        draw: {
          from: { strokeDashoffset: '1' },
          to: { strokeDashoffset: '0' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.15) rotate(20deg)' },
        },
      },
      animation: {
        blink: 'blink 1s steps(1) infinite',
        twinkle: 'twinkle 2.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
