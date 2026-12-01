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
        // New premium dark palette
        carbon: {
          950: '#0A0B09',
          900: '#10110F',
          800: '#191B18',
          700: '#222420',
          600: '#2A2B28',
          500: '#3A3C38',
          400: '#4A4C48',
          DEFAULT: '#10110F',
        },
        parchment: {
          DEFAULT: '#F5F3ED',
          muted: '#A6A69D',
          dim: '#6E6E67',
        },
        gold: {
          DEFAULT: '#B9A16A',
          light: '#CDB97E',
          dark: '#9A8355',
          subtle: 'rgba(185,161,106,0.12)',
        },
        sage: {
          DEFAULT: '#A3B18A',
          light: '#B8C9A0',
          dark: '#8A9872',
          subtle: 'rgba(163,177,138,0.12)',
        },
        // Legacy aliases for unchanged components
        cream: {
          50: '#FFFFFF',
          100: '#F5F3ED',
          200: '#E8E6DF',
          300: '#D8D5CC',
          400: '#C4C1B6',
          500: '#A6A69D',
          DEFAULT: '#F5F3ED',
        },
        navy: {
          950: '#10110F',
          900: '#191B18',
          800: '#222420',
          700: '#2A2B28',
          600: '#3A3C38',
          500: '#6E6E67',
          400: '#A6A69D',
          DEFAULT: '#F5F3ED',
        },
        muted: {
          DEFAULT: '#A6A69D',
        },
        forest: {
          50: '#F5F3ED',
          100: '#E8E6DF',
          200: '#B9A16A',
          300: '#CDB97E',
          400: '#B9A16A',
          500: '#A3B18A',
          600: '#9A8355',
          700: '#8A9872',
          800: '#B9A16A',
          900: '#9A8355',
          950: '#7A6640',
          DEFAULT: '#B9A16A',
        },
        lime: {
          accent: '#A3B18A',
          muted: '#8A9872',
          subtle: 'rgba(163,177,138,0.1)',
        },
        coral: {
          DEFAULT: '#C0442A',
          soft: 'rgba(192,68,42,0.1)',
        },
        beige: {
          50: '#F5F3ED',
          100: '#EDEBE3',
          200: '#E0DDD5',
          300: '#D0CCC3',
          DEFAULT: '#F5F3ED',
        },
        cyber: {
          bg: '#10110F',
          deep: '#191B18',
          surface: '#191B18',
          card: '#191B18',
          cardBorder: 'rgba(245,243,237,0.07)',
          green: '#B9A16A',
          blue: '#A3B18A',
          purple: '#B9A16A',
          violet: '#B9A16A',
          muted: '#A6A69D',
          danger: '#C0442A',
          warning: '#B9A16A',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        editorial: ['"Fraunces"', 'serif'],
      },
      boxShadow: {
        'soft-sm': '0 1px 3px 0 rgba(0,0,0,0.3)',
        'soft': '0 4px 20px -2px rgba(0,0,0,0.4)',
        'soft-lg': '0 10px 30px -4px rgba(0,0,0,0.5)',
        'soft-xl': '0 20px 40px -12px rgba(0,0,0,0.6)',
        'card': '0 0 0 1px rgba(245,243,237,0.06), 0 2px 10px rgba(0,0,0,0.3)',
        'card-hover': '0 0 0 1px rgba(185,161,106,0.3), 0 16px 36px -6px rgba(0,0,0,0.5)',
        'editorial': '0 20px 50px -15px rgba(0,0,0,0.5)',
        'gold': '0 0 20px rgba(185,161,106,0.15)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
