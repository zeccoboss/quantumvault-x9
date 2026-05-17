/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        vault: {
          navy: '#071326', // Deep midnight navy
          titanium: '#0b0f16', // Black titanium
          cyan: '#00e7ff', // Electric cyan
          ice: '#7fe7ff', // Neon ice blue
          emerald: '#25f4a7', // Verification green
          amber: '#ffb020', // Security warnings
          redacted: '#0c1e33',
        },
      },
      fontFamily: {
        ui: ['Inter', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Orbitron', 'Inter', 'system-ui', 'sans-serif'],
        grotesk: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Sans"', 'Inter', 'system-ui', 'sans-serif'],
        terminal: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        glowCyan:
          '0 0 0 1px rgba(0,231,255,0.28), 0 0 30px rgba(0,231,255,0.18), 0 0 90px rgba(0,231,255,0.10)',
        glowEmerald:
          '0 0 0 1px rgba(37,244,167,0.28), 0 0 24px rgba(37,244,167,0.18), 0 0 80px rgba(37,244,167,0.10)',
        glowAmber:
          '0 0 0 1px rgba(255,176,32,0.35), 0 0 30px rgba(255,176,32,0.18), 0 0 90px rgba(255,176,32,0.10)',
      },
      backgroundImage: {
        vaultRadial:
          'radial-gradient(1200px 800px at 30% 10%, rgba(0,231,255,0.14), transparent 60%), radial-gradient(1000px 700px at 70% 20%, rgba(37,244,167,0.10), transparent 55%), radial-gradient(900px 700px at 40% 80%, rgba(127,231,255,0.08), transparent 55%)',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1' },
          '45%': { opacity: '0.9' },
          '50%': { opacity: '0.65' },
          '55%': { opacity: '0.95' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scan: {
          '0%': { transform: 'translateX(-120%)', opacity: '0' },
          '15%': { opacity: '1' },
          '100%': { transform: 'translateX(120%)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
        pulseDot: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.7' },
          '50%': { transform: 'scale(1.9)', opacity: '1' },
        },
      },
      animation: {
        flicker: 'flicker 4s ease-in-out infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        scan: 'scan 2.8s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
        pulseDot: 'pulseDot 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
