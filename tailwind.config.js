/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: { '2xl': '1400px' },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        // Custom hub tokens
        surface: 'hsl(var(--surface))',
        'surface-elevated': 'hsl(var(--surface-elevated))',
        'brand-primary': 'hsl(var(--brand-primary))',
        'brand-secondary': 'hsl(var(--brand-secondary))',
        'brand-accent': 'hsl(var(--brand-accent))',
        'brand-glow': 'hsl(var(--brand-glow))',
        'text-primary': 'hsl(var(--text-primary))',
        'text-secondary': 'hsl(var(--text-secondary))',
        'text-muted': 'hsl(var(--text-muted))',
        success: 'hsl(var(--success))',
        warning: 'hsl(var(--warning))',
        info: 'hsl(var(--info))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        xl: 'calc(var(--radius) + 4px)',
        '2xl': 'calc(var(--radius) + 8px)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-sm': '0 0 10px -2px hsl(var(--brand-glow) / 0.3)',
        'glow': '0 0 20px -4px hsl(var(--brand-glow) / 0.4)',
        'glow-lg': '0 0 40px -8px hsl(var(--brand-glow) / 0.5)',
        'card': '0 1px 3px hsl(var(--border) / 0.4), 0 4px 12px hsl(var(--background) / 0.8)',
        'card-hover': '0 4px 12px hsl(var(--border) / 0.6), 0 8px 24px hsl(var(--background) / 0.9)',
        'inner-glow': 'inset 0 1px 0 hsl(var(--brand-primary) / 0.1)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'mesh-gradient': 'radial-gradient(at 40% 20%, hsl(var(--brand-primary) / 0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, hsl(var(--brand-secondary) / 0.1) 0px, transparent 50%), radial-gradient(at 0% 50%, hsl(var(--brand-accent) / 0.08) 0px, transparent 50%)',
        'hero-gradient': 'linear-gradient(135deg, hsl(var(--brand-primary) / 0.08) 0%, hsl(var(--brand-secondary) / 0.06) 50%, hsl(var(--brand-accent) / 0.04) 100%)',
        'card-gradient': 'linear-gradient(145deg, hsl(var(--surface-elevated)) 0%, hsl(var(--surface)) 100%)',
        'border-gradient': 'linear-gradient(135deg, hsl(var(--brand-primary) / 0.5), hsl(var(--brand-secondary) / 0.5))',
      },
      keyframes: {
        'accordion-down': {
          from: { height: 0 },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: 0 },
        },
        'fade-in': {
          from: { opacity: 0, transform: 'translateY(4px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        'overlay-in': {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        'overlay-out': {
          from: { opacity: 1 },
          to: { opacity: 0 },
        },
        'dialog-in': {
          from: { opacity: 0, transform: 'translate(-50%, -48%) scale(0.96)' },
          to: { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' },
        },
        'dialog-out': {
          from: { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' },
          to: { opacity: 0, transform: 'translate(-50%, -48%) scale(0.96)' },
        },
        'slide-in-left': {
          from: { opacity: 0, transform: 'translateX(-8px)' },
          to: { opacity: 1, transform: 'translateX(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 8px hsl(var(--brand-primary) / 0.3)' },
          '50%': { boxShadow: '0 0 20px hsl(var(--brand-primary) / 0.6)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'snowfall': {
          '0%': { transform: 'translateY(-100px) translateX(0px)', opacity: 0 },
          '10%': { opacity: 1 },
          '90%': { opacity: 0.8 },
          '100%': { transform: 'translateY(100vh) translateX(40px)', opacity: 0 },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.3s ease-out',
        'overlay-in': 'overlay-in 0.2s ease-out',
        'overlay-out': 'overlay-out 0.15s ease-in',
        'dialog-in': 'dialog-in 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
        'dialog-out': 'dialog-out 0.15s cubic-bezier(0.4, 0, 1, 1)',
        'slide-in-left': 'slide-in-left 0.3s ease-out',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'snowfall': 'snowfall linear infinite',
        'spin-slow': 'spin-slow 12s linear infinite',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
