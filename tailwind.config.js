/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Single accent for the whole site. Amber/gold reads warm and editorial
        // and stays legible on both surfaces: use 700 for text on light,
        // 300/400 for text on dark. 500 is the mark/fill tone.
        primary: {
          50: '#fff9ed',
          100: '#fff0d1',
          200: '#ffdf9f',
          300: '#ffc966',
          400: '#ffb23d',
          500: '#f5991b',
          600: '#d97b0c',
          700: '#b35c0a',
          800: '#8f470e',
          900: '#763b10',
          950: '#431c04',
        },
      },
      fontFamily: {
        // Display for headings, Inter for prose, mono for every piece of
        // metadata (dates, counts, labels, tech tags).
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        label: '0.18em',
      },
      maxWidth: {
        page: '72rem',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slide-up': 'slideUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
}
