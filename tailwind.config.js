/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFFFF',
          100: '#FDFBF7',
          200: '#F8F5EE',
          300: '#F1ECE1',
          400: '#E7DFD0',
          500: '#D5C8B4',
          DEFAULT: '#FDFBF7',
        },
        navy: {
          950: '#070C1A',
          900: '#0A1128',
          800: '#111D3D',
          700: '#1C2E59',
          600: '#334155',
          500: '#64748B',
          400: '#94A3B8',
          DEFAULT: '#0A1128',
        },
        forest: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBF7D0',
          300: '#86EFAC',
          400: '#4ADE80',
          500: '#22C55E',
          600: '#16A34A',
          700: '#15803D',
          800: '#1B4D3E',
          900: '#13392E',
          950: '#0D261F',
          DEFAULT: '#1B4D3E',
        },
        lime: {
          accent: '#A3E635',
          muted: '#84CC16',
          subtle: '#ECFCCB',
        },
        coral: {
          DEFAULT: '#B33925',
          soft: '#FEE2E2',
        },
        beige: {
          50: '#FCFAF6',
          100: '#F7F3EA',
          200: '#EFE7DA',
          300: '#E5DAC8',
          DEFAULT: '#F3EFE6',
        },
        // Backward-compatible semantic cyber aliases mapped to the editorial palette
        cyber: {
          bg: '#FDFBF7',
          deep: '#F8F5EE',
          surface: '#FFFFFF',
          card: '#FFFFFF',
          cardBorder: '#E7DFD0',
          green: '#1B4D3E',
          blue: '#1C2E59',
          purple: '#2D6A4F',
          violet: '#1B4D3E',
          muted: '#64748B',
          danger: '#E07A5F',
          warning: '#D97706',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        editorial: ['"Fraunces"', 'serif'],
      },
      boxShadow: {
        'soft-sm': '0 1px 3px 0 rgba(10, 17, 40, 0.04), 0 1px 2px -1px rgba(10, 17, 40, 0.04)',
        'soft': '0 4px 20px -2px rgba(10, 17, 40, 0.05)',
        'soft-lg': '0 10px 30px -4px rgba(10, 17, 40, 0.08)',
        'soft-xl': '0 20px 40px -12px rgba(10, 17, 40, 0.1)',
        'card': '0 0 0 1px rgba(10, 17, 40, 0.06), 0 2px 10px rgba(10, 17, 40, 0.04)',
        'card-hover': '0 0 0 1px rgba(27, 77, 62, 0.25), 0 16px 36px -6px rgba(10, 17, 40, 0.09)',
        'editorial': '0 20px 50px -15px rgba(10, 17, 40, 0.07)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
