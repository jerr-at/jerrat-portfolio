/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: '#0A0A0B',
        surface: '#131316',
        'surface-raised': '#1A1A1E',
        border: {
          DEFAULT: '#232326',
          hover: '#2E2E33',
        },
        ink: {
          DEFAULT: '#F5F5F7',
          muted: '#9A9AA2',
          faint: '#5F5F66',
        },
        accent: {
          DEFAULT: '#0A84FF',
          dim: '#0A84FF1A',
          hover: '#3396FF',
        },
        signal: '#2FD98A',
      },
      fontFamily: {
        display: ['"Instrument Sans"', 'Inter', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.02em' }],
      },
      maxWidth: {
        content: '72rem',
      },
      transitionTimingFunction: {
        product: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(to right, #ffffff08 1px, transparent 1px), linear-gradient(to bottom, #ffffff08 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
