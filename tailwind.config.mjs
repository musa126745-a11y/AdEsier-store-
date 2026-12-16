/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,jsx,ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        night: '#0A0D0E',
        panel: '#11171A',
        panelHi: '#182025',
        neon: '#7CFF00',
        crimson: '#D91E2A',
        gold: '#FFD700',
        ink: '#EEF2F4',
        mute: '#97A3AA',
      },
      fontFamily: {
        display: ['"Arial Black"', 'Impact', '"Segoe UI"', 'Roboto', 'Arial', 'sans-serif'],
        body: ['"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 18px rgba(124,255,0,0.55), 0 0 42px rgba(124,255,0,0.22)',
        neonRed: '0 0 18px rgba(217,30,42,0.6), 0 0 42px rgba(217,30,42,0.25)',
        gold: '0 0 18px rgba(255,215,0,0.5), 0 0 40px rgba(255,215,0,0.18)',
      },
      keyframes: {
        sheen: {
          '0%': { transform: 'translateX(-120%) skewX(-20deg)' },
          '100%': { transform: 'translateX(220%) skewX(-20deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        sheen: 'sheen 3.2s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
