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
        gold: {
          DEFAULT: '#C8A96E',
          bright: '#E8C97E',
          dim: '#6B5A38',
        },
        steel: {
          DEFAULT: '#8A9BB0',
          dim: 'rgba(138,155,176,0.3)',
        },
        canvas: '#000000',
        deep: '#020204',
        card: 'rgba(255,255,255,0.02)',
      },
      fontFamily: {
        display: ['var(--font-bebas)', 'Impact', 'sans-serif'],
        body: ['var(--font-inter)', 'Helvetica Neue', 'sans-serif'],
      },
      fontSize: {
        'display-2xl': ['clamp(80px,14vw,200px)', { lineHeight: '0.85' }],
        'display-xl': ['clamp(60px,10vw,140px)', { lineHeight: '0.88' }],
        'display-lg': ['clamp(48px,7vw,100px)', { lineHeight: '0.92' }],
        'display-md': ['clamp(40px,6vw,80px)', { lineHeight: '0.95' }],
        'display-hero': ['clamp(72px,12vw,180px)', { lineHeight: '0.88' }],
      },
      letterSpacing: {
        widest2: '0.3em',
        widest3: '0.5em',
      },
      animation: {
        'word-reveal': 'wordReveal 1.2s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in': 'fadeIn 1s ease forwards',
        'scroll-line': 'scrollLine 2s ease-in-out infinite',
        'bar-pulse': 'barPulse 3s ease-in-out infinite',
        'blueprint-scan': 'blueprintScan 3s linear infinite',
        'radial-fill-80': 'radialFill80 2s ease-out forwards',
        'radial-fill-95': 'radialFill95 2s ease-out forwards',
        'radial-fill-100': 'radialFill100 2s ease-out forwards',
        'loader-reveal': 'loaderReveal 1s ease 0.5s forwards',
        'loader-progress': 'loadProgress 2.5s cubic-bezier(0.4,0,0.2,1) 1s forwards',
        pulse: 'pulse 1.5s ease-in-out infinite',
      },
      keyframes: {
        wordReveal: { to: { transform: 'translateY(0)' } },
        fadeIn: { to: { opacity: '1' } },
        scrollLine: {
          '0%,100%': { transform: 'scaleY(1)', opacity: '1' },
          '50%': { transform: 'scaleY(0.4)', opacity: '0.3' },
        },
        barPulse: {
          '0%,100%': { opacity: '0.15' },
          '50%': { opacity: '0.7' },
        },
        blueprintScan: {
          '0%': { top: '0', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { top: '100%', opacity: '0' },
        },
        radialFill80: { to: { strokeDashoffset: '44' } },
        radialFill95: { to: { strokeDashoffset: '11' } },
        radialFill100: { to: { strokeDashoffset: '0' } },
        loaderReveal: {
          from: { opacity: '0', transform: 'translateY(30px)', letterSpacing: '0.8em' },
          to: { opacity: '1', transform: 'translateY(0)', letterSpacing: '0.3em' },
        },
        loadProgress: { to: { width: '100%' } },
        pulse: {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(1.5)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
