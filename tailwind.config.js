/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        void: '#050505',
        panel: '#0e0e11',
        card: '#131318',
        fg: '#f6f4f2',
        mut: '#a8a8af',
        dim: '#5f5f67',
        accent: '#ff4b4b',
        hero: '#ff4b4b',
        skill: '#ff7d36',
        exp: '#ffa828',
        proj: '#ffcc2a',
        cert: '#8dff55',
        edu: '#26f2d5',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        heading: ['Bricolage Grotesque', 'sans-serif'],
        display: ['Bangers', 'cursive'],
      },
      boxShadow: {
        'tech-sm': '0 0 0 1px rgba(255,255,255,.06)',
        'tech': '0 0 0 1px rgba(255,255,255,.08)',
        'tech-lg': '0 0 0 1px rgba(255,255,255,.1)',
      },
    },
  },
  plugins: [],
}
