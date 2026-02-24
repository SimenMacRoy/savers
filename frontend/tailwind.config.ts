import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      // ─── Brand Colors ──────────────────────────────────────────────────────
      colors: {
        brand: {
          red:   '#E31837',
          navy:  '#002B5C',
          gray:  '#F5F5F5',
          white: '#FFFFFF',
        },
        // Semantic aliases that map to brand palette
        primary: {
          DEFAULT: '#E31837',
          foreground: '#FFFFFF',
          hover: '#C41530',
          light: '#FEE2E8',
        },
        secondary: {
          DEFAULT: '#002B5C',
          foreground: '#FFFFFF',
          hover: '#003875',
          light: '#E8EEFA',
        },
        // Tag colors (for discount UI indicators)
        tag: {
          silver: '#C0C0C0',
          purple: '#7C3AED',
          blue:   '#2563EB',
          green:  '#16A34A',
          orange: '#EA580C',
          yellow: '#CA8A04',
        },
      },
      // ─── Typography ────────────────────────────────────────────────────────
      fontFamily: {
        sans: ['Nunito', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs:   ['0.75rem',  { lineHeight: '1rem' }],
        sm:   ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem',     { lineHeight: '1.5rem' }],
        lg:   ['1.125rem', { lineHeight: '1.75rem' }],
        xl:   ['1.25rem',  { lineHeight: '1.75rem' }],
        '2xl':['1.5rem',   { lineHeight: '2rem' }],
        '3xl':['1.875rem', { lineHeight: '2.25rem' }],
        '4xl':['2.25rem',  { lineHeight: '2.5rem' }],
      },
      // ─── Spacing ───────────────────────────────────────────────────────────
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      // ─── Border Radius ─────────────────────────────────────────────────────
      borderRadius: {
        lg: '0.5rem',
        xl: '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      // ─── Shadows ───────────────────────────────────────────────────────────
      boxShadow: {
        card: '0 2px 8px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 8px 24px rgba(0, 0, 0, 0.12)',
        'brand': '0 4px 14px rgba(227, 24, 55, 0.3)',
      },
      // ─── Breakpoints ───────────────────────────────────────────────────────
      screens: {
        xs:  '480px',
        sm:  '640px',
        md:  '768px',
        lg:  '1024px',
        xl:  '1280px',
        '2xl': '1536px',
      },
      // ─── Animation ─────────────────────────────────────────────────────────
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        shimmer:  'shimmer 1.5s infinite linear',
        slideUp:  'slideUp 0.2s ease-out',
      },
    },
  },
  plugins: [],
}

export default config
