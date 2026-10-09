/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        serif: ['"Fraunces"', 'serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      colors: {
        cream: '#F7F2E8',
        forest: '#16382B',
        leaf: '#2F8F5B',
        lime: '#C5E063',
        terracotta: '#E2704A',
        sand: '#EADFC8',
        ink: '#1B1B18',
        pathways: {
          resell: '#16382B',
          donate: '#F08A8A',
          reuse: '#6CB6E8',
          upcycle: '#F2B632',
          recycle: '#9CCB3B',
        }
      },
      borderRadius: {
        '4xl': '2rem', // 32px
      },
      boxShadow: {
        'paper': '0 4px 20px -2px rgba(22, 56, 43, 0.05), 0 2px 8px -2px rgba(22, 56, 43, 0.05)',
      },
      backgroundImage: {
        'paper-grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.04'/%3E%3C/svg%3E\")",
      }
    },
  },
  plugins: [],
}
