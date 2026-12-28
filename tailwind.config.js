/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: 'var(--paper-bg)',
        card: 'var(--card-bg)',
        'ink-navy': 'var(--ink-navy)',
        'ink-line': 'var(--ink-line)',
        ink: 'var(--ink-primary)',
        'ink-2': 'var(--ink-secondary)',
        'ink-3': 'var(--ink-muted)',
        hairline: 'var(--hairline)',
        chip: 'var(--chip-border)',
        pill: 'var(--pill-black)',
      },
    },
  },
  plugins: [],
};
