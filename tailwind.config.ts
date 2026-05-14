import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FBF6ED',
        'cream-2': '#F4ECDE',
        'cream-3': '#F7F2EA',
        blush: '#D7A9A9',
        'blush-dark': '#B8848A',
        'blush-soft': '#EAD0CF',
        sage: '#A6B89F',
        'sage-dark': '#7E9379',
        'sage-bg': '#EEF4EC',
        gold: '#BC9968',
        linen: '#E6DBC9',
        espresso: '#3E312A',
        umber: '#6A584F',
        walnut: '#261B16',
        // status colours for admin
        'st-pending':     '#F0C040',
        'st-pending-bg':  '#FEFAE8',
        'st-pending-txt': '#7A6010',
        'st-confirmed':   '#7E9379',
        'st-confirmed-bg':'#EEF4EC',
        'st-refused':     '#C47070',
        'st-refused-bg':  '#FBEFEF',
        'st-archived':    '#9AA4AE',
        'st-archived-bg': '#F0F2F4',
        'st-border-ref':  '#E5AEAE',
        'st-border-arch': '#CBD2D9',
      },
      fontFamily: {
        lato:      ['var(--font-lato)', 'sans-serif'],
        cormorant: ['var(--font-cormorant)', 'serif'],
        italianno: ['var(--font-italianno)', 'cursive'],
      },
      keyframes: {
        heroZoom: {
          from: { transform: 'scale(1)' },
          to:   { transform: 'scale(1.08)' },
        },
        heroBounce: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(9px)' },
        },
        spin: { to: { transform: 'rotate(360deg)' } },
        toastIn: {
          from: { opacity: '0', transform: 'translateX(20px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        heroZoom:   'heroZoom 22s ease-in-out infinite alternate',
        heroBounce: 'heroBounce 2.5s ease-in-out infinite',
        spin:       'spin .8s linear infinite',
        toastIn:    'toastIn .25s ease-out',
      },
    },
  },
  plugins: [],
}

export default config
