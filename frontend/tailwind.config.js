/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#05050a',
        ink: '#0c0a14',
        edge: '#1a1530',
        neon: {
          blue: '#3a5cff',
          cyan: '#00e5ff',
          magenta: '#ff2bd6',
          red: '#ff3355',
          purple: '#7c3aed',
          violet: '#a855f7',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'grid-neon':
          'linear-gradient(rgba(124,58,237,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(58,92,255,0.08) 1px, transparent 1px)',
        'radial-noir':
          'radial-gradient(ellipse at top, rgba(124,58,237,0.18), transparent 55%), radial-gradient(ellipse at bottom right, rgba(255,51,85,0.12), transparent 60%), linear-gradient(to bottom, #05050a, #000)',
      },
      boxShadow: {
        'neon-blue': '0 0 24px rgba(58,92,255,0.45)',
        'neon-purple': '0 0 24px rgba(124,58,237,0.55)',
        'neon-red': '0 0 24px rgba(255,51,85,0.45)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'gradient-x': 'gradient-x 8s ease infinite',
        'glitch': 'glitch 3.6s infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        glitch: {
          '0%, 92%, 100%': { transform: 'translate(0)', textShadow: '0 0 6px rgba(124,58,237,0.4)' },
          '93%': { transform: 'translate(-1px, 1px)', textShadow: '2px 0 #ff3355, -2px 0 #00e5ff' },
          '94%': { transform: 'translate(1px, -1px)', textShadow: '-2px 0 #ff3355, 2px 0 #3a5cff' },
          '95%': { transform: 'translate(0)', textShadow: '0 0 6px rgba(124,58,237,0.4)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
