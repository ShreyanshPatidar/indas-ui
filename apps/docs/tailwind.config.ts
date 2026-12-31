import type { Config } from 'tailwindcss'
import preset from '../../packages/indas-ui/dist/tokens/tailwind-preset.cjs'

const config: Config = {
  // The colours come from the published preset, so the docs show what an app that installs it gets.
  presets: [preset as Partial<Config>],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/indas-ui/src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/indas-ui/dist/**/*.{js,cjs}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Semantic font size tokens
        xs: ['var(--font-size-xs)', { lineHeight: 'var(--line-height-xs)' }],
        sm: ['var(--font-size-sm)', { lineHeight: 'var(--line-height-sm)' }],
        base: ['var(--font-size-md)', { lineHeight: 'var(--line-height-md)' }],
        lg: ['var(--font-size-lg)', { lineHeight: 'var(--line-height-lg)' }],
        xl: ['var(--font-size-xl)', { lineHeight: 'var(--line-height-xl)' }],
        '2xl': ['var(--font-size-2xl)', { lineHeight: 'var(--line-height-2xl)' }],
        '3xl': ['var(--font-size-3xl)', { lineHeight: 'var(--line-height-3xl)' }],
        '4xl': ['var(--font-size-4xl)', { lineHeight: 'var(--line-height-4xl)' }],
      },
      fontWeight: {
        normal: 'var(--font-weight-normal)',
        medium: 'var(--font-weight-medium)',
        semibold: 'var(--font-weight-semibold)',
        bold: 'var(--font-weight-bold)',
      },
      spacing: {
        // Semantic spacing tokens
        1: 'var(--space-1)',
        2: 'var(--space-2)',
        3: 'var(--space-3)',
        4: 'var(--space-4)',
        5: 'var(--space-5)',
        6: 'var(--space-6)',
        8: 'var(--space-8)',
        10: 'var(--space-10)',
        12: 'var(--space-12)',
        16: 'var(--space-16)',
      },
      borderRadius: {
        // Semantic radius tokens
        sm: 'var(--radius-sm)',
        DEFAULT: 'var(--radius-md)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        // Semantic shadow tokens
        sm: 'var(--shadow-sm)',
        DEFAULT: 'var(--shadow-md)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
      },
      // Component-specific utilities
      maxWidth: {
        'screen-2xl': '1536px',
      },
      // Focus ring configuration
      ringColor: {
        DEFAULT: 'rgb(var(--color-accent) / 0.5)',
      },
      ringOffsetColor: {
        DEFAULT: 'rgb(var(--bg-app))',
      },
      // Animation configuration
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'fade-out': 'fadeOut 0.2s ease-out',
        'slide-up': 'slideUp 0.2s ease-out',
        'slide-down': 'slideDown 0.2s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'attention-pulse': 'attention-pulse 2.5s ease-in-out infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        slideUp: {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        // Chat message animations
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.98) translateY(8px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        sendBubble: {
          '0%': { transform: 'translateY(10px) scale(0.96)', opacity: '0' },
          '100%': { transform: 'translateY(0) scale(1)', opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'attention-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgb(var(--color-warning) / 0)' },
          '50%': { boxShadow: '0 0 0 4px rgb(var(--color-warning) / 0.15)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-8deg)' },
          '75%': { transform: 'rotate(8deg)' },
        },
      },
      // Transition configuration
      transitionDuration: {
        DEFAULT: '150ms',
        fast: '100ms',
        slow: '300ms',
      },
    },
  },
  plugins: [
    // Custom plugin for semantic utilities
    function ({ addUtilities, addComponents }: any) {
      // Focus ring utilities
      addUtilities({
        '.focus-ring': {
          '@apply focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-bg-app': {},
        },
        '.focus-ring-error': {
          '@apply focus:outline-none focus:ring-2 focus:ring-error/50 focus:ring-offset-2 focus:ring-offset-bg-app': {},
        },
        '.focus-ring-success': {
          '@apply focus:outline-none focus:ring-2 focus:ring-success/50 focus:ring-offset-2 focus:ring-offset-bg-app': {},
        },
      })

      // Component base classes
      addComponents({
        // Button semantic styles
        '.btn-primary': {
          '@apply bg-accent text-fg-inverse hover:bg-accent-hover focus-ring disabled:opacity-50 disabled:cursor-not-allowed': {},
        },
        '.btn-secondary': {
          '@apply bg-bg-subtle text-fg-default border border-bd-default hover:bg-bg-hover focus-ring': {},
        },
        '.btn-ghost': {
          '@apply text-fg-default hover:bg-bg-hover focus-ring': {},
        },
        '.btn-destructive': {
          '@apply bg-error text-fg-inverse hover:bg-error-hover focus-ring-error': {},
        },

        // Input semantic styles
        '.input-base': {
          '@apply bg-bg-surface text-fg-default border border-bd-default rounded-md px-3 py-2 placeholder:text-fg-subtle focus-ring disabled:opacity-50 disabled:cursor-not-allowed': {},
        },
        '.input-error': {
          '@apply border-error focus-ring-error': {},
        },

        // Card semantic styles
        '.card-base': {
          '@apply bg-bg-surface border border-bd-default rounded-lg shadow-sm': {},
        },

        // Text semantic styles
        '.text-default': {
          '@apply text-fg-default': {},
        },
        '.text-muted': {
          '@apply text-fg-muted': {},
        },
        '.text-subtle': {
          '@apply text-fg-subtle': {},
        },
        '.text-accent': {
          '@apply text-fg-accent': {},
        },

        // Layout semantic styles
        '.bg-app': {
          '@apply bg-bg-app': {},
        },
        '.bg-surface': {
          '@apply bg-bg-surface': {},
        },
        '.bg-header': {
          '@apply bg-bg-header': {},
        },
        '.bg-sidebar': {
          '@apply bg-bg-sidebar': {},
        },
      })
    },

    // Line clamp utilities
    function ({ addUtilities }: any) {
      const newUtilities = {
        '.line-clamp-1': {
          overflow: 'hidden',
          display: '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '1',
        },
        '.line-clamp-2': {
          overflow: 'hidden',
          display: '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '2',
        },
        '.line-clamp-3': {
          overflow: 'hidden',
          display: '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '3',
        },
        '.line-clamp-none': {
          overflow: 'visible',
          display: 'block',
          '-webkit-box-orient': 'horizontal',
          '-webkit-line-clamp': 'none',
        },
      }
      addUtilities(newUtilities)
    },
  ],
}

export default config