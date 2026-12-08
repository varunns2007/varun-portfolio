/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#050505',
          secondary: '#09090D',
          elevated: '#101014',
          high: '#16161D',
        },
        text: {
          primary: '#F5F5F7',
          secondary: '#A1A1AA',
          muted: '#71717A',
        },
        accent: {
          violet: '#8B5CF6',
          cyan: '#22D3EE',
          blue: '#3B82F6',
          emerald: '#34D399',
          amber: '#F59E0B',
          coral: '#FB7185',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        obsidian: '0 20px 60px -15px rgba(0, 0, 0, 0.85), inset 0 1px 0 0 rgba(255, 255, 255, 0.06)',
        'obsidian-hover': '0 28px 80px -16px rgba(0, 0, 0, 0.95), inset 0 1px 0 0 rgba(255, 255, 255, 0.12)',
        glow: '0 0 40px -10px rgba(139, 92, 246, 0.25)',
      },
    },
  },
  plugins: [],
}
