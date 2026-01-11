/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // --- WARNA & FONT MAS (SAYA PERTAHANKAN) ---
      colors: {
        'rdk-maroon': '#6E0E1A',
        'rdk-gold': '#F5A623',
        'rdk-golden-dark': '#c4851c',
        'rdk-cream': '#F8F3E8',
      },
      fontFamily: {
        'playfair': ['"Playfair Display"', 'serif'],
        'montserrat': ['"Montserrat"', 'sans-serif'],
      },

      // --- ANIMASI WIGGLE (PINDAH KE SINI BIAR JALAN) ---
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'translateY(-8px)' },
          '50%': { transform: 'translateY(8px)' },
        },
        'wiggle-slow': {
          '0%, 100%': { transform: 'translateY(-6px)' },
          '50%': { transform: 'translateY(6px)' },
        }
      },
      animation: {
        wiggle: 'wiggle 4s ease-in-out infinite',
        'wiggle-slow': 'wiggle-slow 6s ease-in-out infinite 1s',
      },
    },
  },
  plugins: [],
}