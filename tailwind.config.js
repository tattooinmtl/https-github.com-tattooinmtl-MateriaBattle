/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ff: {
          dark: '#0a0a1a',
          primary: '#1a1a3e',
          secondary: '#2d2d5a',
          accent: '#6366f1',
          gold: '#ffd700',
          crystal: '#00ffff',
          fire: '#ff4444',
          ice: '#44aaff',
          lightning: '#ffaa00',
          earth: '#88cc44',
          wind: '#88ffcc',
          water: '#4488ff',
          holy: '#ffffff',
          dark_elem: '#443366'
        }
      },
      animation: {
        'card-draw': 'drawCard 0.5s ease-out',
        'card-play': 'playCard 0.3s ease-out',
        'attack': 'attackShake 0.3s ease-in-out',
        'damage': 'damageFlash 0.2s ease-out',
        'heal': 'healPulse 0.5s ease-out',
        'pack-open': 'packOpen 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
        'crystal-gain': 'crystalSpin 1s ease-out',
      },
      keyframes: {
        drawCard: {
          '0%': { transform: 'translateY(-100%) rotate(-10deg)', opacity: '0' },
          '100%': { transform: 'translateY(0) rotate(0)', opacity: '1' },
        },
        playCard: {
          '0%': { transform: 'scale(1.1)', opacity: '0.5' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        attackShake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' },
        },
        damageFlash: {
          '0%, 100%': { filter: 'brightness(1)' },
          '50%': { filter: 'brightness(2) sepia(1) hue-rotate(-50deg) saturate(3)' },
        },
        healPulse: {
          '0%, 100%': { filter: 'brightness(1)' },
          '50%': { filter: 'brightness(1.3) drop-shadow(0 0 10px #44ff44)' },
        },
        packOpen: {
          '0%': { transform: 'scale(0.8) rotate(0deg)', opacity: '0' },
          '50%': { transform: 'scale(1.1) rotate(5deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        crystalSpin: {
          '0%': { transform: 'rotate(0deg) scale(1)' },
          '50%': { transform: 'rotate(180deg) scale(1.2)' },
          '100%': { transform: 'rotate(360deg) scale(1)' },
        },
      }
    },
  },
  plugins: [],
}
