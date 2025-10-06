/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#FF6B00", // Updated to use #FF6B00 as primary
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        chart: {
          '1': "hsl(var(--chart-1))",
          '2': "hsl(var(--chart-2))",
          '3': "hsl(var(--chart-3))",
          '4': "hsl(var(--chart-4))",
          '5': "hsl(var(--chart-5))",
        },
        // New strategic color palette
        'electric-blue': '#2563EB',
        'dark-navy': '#1E3A8A',
        'pale-blue': '#EFF6FF',
        'warning-amber': '#F59E0B',
        'critical-red': '#EF4444',
        'secure-green': '#84CC16',
        'cyber-black': '#0F172A',
        'neural-gray': '#6B7280',
        // Dark mode colors
        'dark-electric': '#3B82F6',
        'dark-background': '#0F172A',
        'dark-surface': '#1E293B',
        'dark-text': '#F1F5F9',
        'dark-alert': '#F87171',
        // Orange CTA color
        'cta-orange': '#FF6B00',
        // Orange theme colors
        orange: {
          '50': '#fff7ed',
          '100': '#ffedd5',
          '200': '#fed7aa',
          '300': '#fdba74',
          '400': '#fb923c',
          '500': '#FF6B00', // Our primary orange
          '600': '#ea580c',
          '700': '#c2410c',
          '800': '#9a3412',
          '900': '#7c2d12',
          '950': '#431407',
        },
        purple: {
          '50': '#faf5ff',
          '100': '#f3e8ff',
          '200': '#e9d5ff',
          '300': '#d8b4fe',
          '400': '#c084fc',
          '500': '#a855f7',
          '600': '#9333ea',
          '700': '#7c3aed',
          '800': '#6b21a8',
          '900': '#581c87',
          '950': '#3b0764',
        },
        blue: {
          '50': '#eff6ff',
          '100': '#dbeafe',
          '200': '#bfdbfe',
          '300': '#93c5fd',
          '400': '#60a5fa',
          '500': '#3b82f6',
          '600': '#2563eb',
          '700': '#1d4ed8',
          '800': '#1e40af',
          '900': '#1e3a8a',
          '950': '#172554',
        },
        indigo: {
          '50': '#eef2ff',
          '100': '#e0e7ff',
          '200': '#c7d2fe',
          '300': '#a5b4fc',
          '400': '#818cf8',
          '500': '#6366f1',
          '600': '#4f46e5',
          '700': '#4338ca',
          '800': '#3730a3',
          '900': '#312e81',
          '950': '#1e1b4b',
        },
        emerald: {
          '50': '#ecfdf5',
          '100': '#d1fae5',
          '200': '#a7f3d0',
          '300': '#6ee7b7',
          '400': '#34d399',
          '500': '#10b981',
          '600': '#059669',
          '700': '#047857',
          '800': '#065f46',
          '900': '#064e3b',
          '950': '#022c22',
        },
      },
      
      // DESIGN SYSTEM: Typography Scale
      fontSize: {
        // Base sizes with consistent line heights
        'xs': ['0.75rem', { lineHeight: '1rem' }],      // 12px
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],  // 14px
        'base': ['1rem', { lineHeight: '1.5rem' }],     // 16px
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],  // 18px
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],   // 20px
        '2xl': ['1.5rem', { lineHeight: '2rem' }],      // 24px
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],   // 36px
        '5xl': ['3rem', { lineHeight: '1' }],           // 48px
        
        // Design system specific sizes
        'heading-1': ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '-0.02em' }],
        'heading-2': ['1.875rem', { lineHeight: '2.25rem', letterSpacing: '-0.01em' }],
        'heading-3': ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.01em' }],
        'heading-4': ['1.25rem', { lineHeight: '1.75rem' }],
        'heading-5': ['1.125rem', { lineHeight: '1.5rem' }],
        'heading-6': ['1rem', { lineHeight: '1.5rem' }],
        'body-lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'body': ['1rem', { lineHeight: '1.5rem' }],
        'body-sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'caption': ['0.75rem', { lineHeight: '1rem' }],
        'overline': ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.05em' }],
      },
      
      // DESIGN SYSTEM: Spacing Scale
      spacing: {
        // Consistent spacing units
        '4.5': '1.125rem',  // 18px
        '13': '3.25rem',    // 52px
        '15': '3.75rem',    // 60px
        '17': '4.25rem',    // 68px
        '18': '4.5rem',     // 72px
        '19': '4.75rem',    // 76px
        '21': '5.25rem',    // 84px
        '22': '5.5rem',     // 88px
        
        // Section spacing
        'section-sm': '2rem',    // 32px - py-8
        'section': '3rem',       // 48px - py-12
        'section-md': '4rem',    // 64px - py-16
        'section-lg': '5rem',    // 80px - py-20
        'section-xl': '6rem',    // 96px - py-24
        
        // Component spacing
        'card': '1.25rem',       // 20px - p-5
        'card-sm': '1rem',       // 16px - p-4
        'card-lg': '1.5rem',     // 24px - p-6
        'button': '0.5rem 1rem', // py-2 px-4
        'button-sm': '0.375rem 0.75rem', // py-1.5 px-3
        'button-lg': '0.75rem 1.5rem',    // py-3 px-6
      },
      
      // DESIGN SYSTEM: Font Weights
      fontWeight: {
        'hairline': '100',
        'thin': '200',
        'light': '300',
        'normal': '400',
        'medium': '500',
        'semibold': '600',
        'bold': '700',
        'extrabold': '800',
        'black': '900',
        // Design system specific
        'heading': '700',
        'body': '400',
        'button': '500',
      },
      
      // DESIGN SYSTEM: Border Radius
      borderRadius: {
        'none': '0',
        'sm': '0.125rem',    // 2px
        'DEFAULT': '0.25rem', // 4px
        'md': '0.375rem',    // 6px
        'lg': '0.5rem',      // 8px
        'xl': '0.75rem',     // 12px
        '2xl': '1rem',       // 16px
        '3xl': '1.5rem',     // 24px
        'full': '9999px',
        // Component specific
        'button': '0.375rem', // 6px
        'card': '0.5rem',    // 8px
        'input': '0.375rem', // 6px
      },
      
      // DESIGN SYSTEM: Box Shadows
      boxShadow: {
        'xs': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'sm': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'DEFAULT': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        'inner': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
        'none': 'none',
        // Component specific
        'card': '0px 4px 8px -2px rgba(16, 24, 40, 0.06), 0px 2px 4px -2px rgba(16, 24, 40, 0.04)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'button': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'button-hover': '0 2px 4px 0 rgba(0, 0, 0, 0.1)',
      },
      
      // DESIGN SYSTEM: Transitions
      transitionDuration: {
        '0': '0ms',
        '75': '75ms',
        '100': '100ms',
        '150': '150ms',
        '200': '200ms',
        '300': '300ms',
        '500': '500ms',
        '700': '700ms',
        '1000': '1000ms',
        // Component specific
        'fast': '150ms',
        'base': '200ms',
        'slow': '300ms',
      },
      
      // DESIGN SYSTEM: Z-Index Scale
      zIndex: {
        '0': '0',
        '10': '10',
        '20': '20',
        '30': '30',
        '40': '40',
        '50': '50',
        'dropdown': '1000',
        'sticky': '1020',
        'fixed': '1030',
        'modal-backdrop': '1040',
        'modal': '1050',
        'popover': '1060',
        'tooltip': '1070',
      },
      
      // Update existing animations with design system timing
      animation: {
        "fade-in": "fadeIn 0.2s ease-in-out",
        "fade-out": "fadeOut 0.2s ease-in-out",
        "slide-in": "slideIn 0.2s ease-in-out",
        "slide-out": "slideOut 0.2s ease-in-out",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        // New design system animations
        "scale-in": "scaleIn 0.2s ease-out",
        "scale-out": "scaleOut 0.2s ease-in",
        "spin-slow": "spin 3s linear infinite",
      },
      
      // Update backgroundImage
      backgroundImage: {
        'gradient-threat': 'linear-gradient(90deg, #2563EB 0%, #7C3AED 100%)',
        'gradient-threat-dark': 'linear-gradient(90deg, #3B82F6 0%, #8B5CF6 100%)',
        // Design system gradients
        'gradient-primary': 'linear-gradient(135deg, #FF6B00 0%, #FF8F40 100%)',
        'gradient-overlay': 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%)',
      },
      
      // Add new keyframes
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        fadeOut: {
          "0%": { opacity: 1 },
          "100%": { opacity: 0 },
        },
        slideIn: {
          "0%": { transform: "translateY(10px)", opacity: 0 },
          "100%": { transform: "translateY(0)", opacity: 1 },
        },
        slideOut: {
          "0%": { transform: "translateY(0)", opacity: 1 },
          "100%": { transform: "translateY(10px)", opacity: 0 },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        // New keyframes
        scaleIn: {
          "0%": { transform: "scale(0.95)", opacity: 0 },
          "100%": { transform: "scale(1)", opacity: 1 },
        },
        scaleOut: {
          "0%": { transform: "scale(1)", opacity: 1 },
          "100%": { transform: "scale(0.95)", opacity: 0 },
        },
      },
    },
  },
  plugins: [
    // Custom plugin for design system utilities
    function({ addUtilities, theme }) {
      const newUtilities = {
        // Typography utilities
        '.text-heading-1': {
          fontSize: theme('fontSize.heading-1[0]'),
          lineHeight: theme('fontSize.heading-1[1].lineHeight'),
          letterSpacing: theme('fontSize.heading-1[1].letterSpacing'),
          fontWeight: theme('fontWeight.heading'),
        },
        '.text-heading-2': {
          fontSize: theme('fontSize.heading-2[0]'),
          lineHeight: theme('fontSize.heading-2[1].lineHeight'),
          letterSpacing: theme('fontSize.heading-2[1].letterSpacing'),
          fontWeight: theme('fontWeight.heading'),
        },
        '.text-heading-3': {
          fontSize: theme('fontSize.heading-3[0]'),
          lineHeight: theme('fontSize.heading-3[1].lineHeight'),
          letterSpacing: theme('fontSize.heading-3[1].letterSpacing'),
          fontWeight: theme('fontWeight.semibold'),
        },
        '.text-heading-4': {
          fontSize: theme('fontSize.heading-4[0]'),
          lineHeight: theme('fontSize.heading-4[1].lineHeight'),
          fontWeight: theme('fontWeight.semibold'),
        },
        '.text-heading-5': {
          fontSize: theme('fontSize.heading-5[0]'),
          lineHeight: theme('fontSize.heading-5[1].lineHeight'),
          fontWeight: theme('fontWeight.semibold'),
        },
        '.text-heading-6': {
          fontSize: theme('fontSize.heading-6[0]'),
          lineHeight: theme('fontSize.heading-6[1].lineHeight'),
          fontWeight: theme('fontWeight.semibold'),
        },
        '.text-body-lg': {
          fontSize: theme('fontSize.body-lg[0]'),
          lineHeight: theme('fontSize.body-lg[1].lineHeight'),
        },
        '.text-body': {
          fontSize: theme('fontSize.body[0]'),
          lineHeight: theme('fontSize.body[1].lineHeight'),
        },
        '.text-body-sm': {
          fontSize: theme('fontSize.body-sm[0]'),
          lineHeight: theme('fontSize.body-sm[1].lineHeight'),
        },
        '.text-caption': {
          fontSize: theme('fontSize.caption[0]'),
          lineHeight: theme('fontSize.caption[1].lineHeight'),
        },
        '.text-overline': {
          fontSize: theme('fontSize.overline[0]'),
          lineHeight: theme('fontSize.overline[1].lineHeight'),
          letterSpacing: theme('fontSize.overline[1].letterSpacing'),
          textTransform: 'uppercase',
        },
        
        // Section utilities
        '.section-padding': {
          paddingTop: theme('spacing.section'),
          paddingBottom: theme('spacing.section'),
        },
        '.section-padding-sm': {
          paddingTop: theme('spacing.section-sm'),
          paddingBottom: theme('spacing.section-sm'),
        },
        '.section-padding-lg': {
          paddingTop: theme('spacing.section-lg'),
          paddingBottom: theme('spacing.section-lg'),
        },
        
        // Card utilities
        '.card-padding': {
          padding: theme('spacing.card'),
        },
        '.card-shadow': {
          boxShadow: theme('boxShadow.card'),
        },
        
        // Icon size utilities
        '.icon-xs': { width: '0.75rem', height: '0.75rem' },
        '.icon-sm': { width: '1rem', height: '1rem' },
        '.icon-base': { width: '1.25rem', height: '1.25rem' },
        '.icon-md': { width: '1.5rem', height: '1.5rem' },
        '.icon-lg': { width: '2rem', height: '2rem' },
        '.icon-xl': { width: '2.5rem', height: '2.5rem' },
      }
      
      addUtilities(newUtilities)
    }
  ],
};