/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-space': {
          DEFAULT: '#0A1628',
          light: '#1a2744',
        },
        'cosmic-purple': {
          DEFAULT: '#1e1b4b',
          light: '#312e81',
        },
        'aurora-teal': {
          DEFAULT: '#134e4a',
          light: '#0f766e',
        },
        'sunset-amber': {
          DEFAULT: '#78350f',
          dark: '#451a03',
        },
        'neon-cyan': '#06b6d4',
        'electric-blue': '#3b82f6',
        'soft-purple': '#a78bfa',
        'mint-green': '#34d399',
        'coral-pink': '#fb7185',
        'warm-orange': '#fb923c',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'SF Pro Display', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        'display-xl': ['72px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '900' }],
        'display-l': ['56px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '800' }],
        'display-m': ['48px', { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '800' }],
        'heading-1': ['40px', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '700' }],
        'heading-2': ['32px', { lineHeight: '1.25', letterSpacing: '-0.01em', fontWeight: '700' }],
        'heading-3': ['24px', { lineHeight: '1.3', letterSpacing: '0', fontWeight: '600' }],
        'heading-4': ['20px', { lineHeight: '1.4', letterSpacing: '0', fontWeight: '600' }],
        'body-l': ['18px', { lineHeight: '1.6', letterSpacing: '0', fontWeight: '400' }],
        'body-m': ['16px', { lineHeight: '1.6', letterSpacing: '0', fontWeight: '400' }],
        'body-s': ['14px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }],
        'label': ['12px', { lineHeight: '1.4', letterSpacing: '0.01em', fontWeight: '500' }],
        'caption': ['12px', { lineHeight: '1.4', letterSpacing: '0', fontWeight: '400' }],
      },
      borderRadius: {
        'xs': '8px',
        'sm': '12px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      backdropBlur: {
        'xs': '12px',
        'sm': '16px',
        'md': '24px',
        'lg': '32px',
        'xl': '40px',
        '2xl': '48px',
        '3xl': '60px',
        '4xl': '80px',
        '5xl': '100px',
      },
      boxShadow: {
        'glass-soft': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'glass-standard': '0 8px 32px rgba(0, 0, 0, 0.12)',
        'glass-elevated': '0 16px 48px rgba(0, 0, 0, 0.16)',
        'glass-floating': '0 24px 64px rgba(0, 0, 0, 0.2)',
        'glass-dramatic': '0 32px 96px rgba(0, 0, 0, 0.25)',
        'glow-soft': '0 0 20px rgba(59, 130, 246, 0.3)',
        'glow-medium': '0 0 40px rgba(6, 182, 212, 0.4)',
        'glow-intense': '0 0 60px rgba(167, 139, 250, 0.5)',
        'glow-accent': '0 0 30px rgba(52, 211, 153, 0.6)',
      },
      spacing: {
        '18': '4.5rem',
        '30': '7.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
}

