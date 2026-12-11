/*
 * tailwind-config.js — colors and fonts for the Tailwind CDN.
 * Must be loaded AFTER the Tailwind CDN <script> and before the page renders.
 */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        ground: '#0B0713',
        surface: '#130D21',
        'surface-elevated': '#1B1330',
        accent: '#9D6BFF',
        'accent-soft': '#C4A7FF',
        'on-surface': '#F4F0FF',
        'on-surface-muted': '#9E94B8',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
};
