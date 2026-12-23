/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        void: 'rgb(var(--hex-void) / <alpha-value>)',
        panel: 'rgb(var(--hex-panel) / <alpha-value>)',
        card: 'rgb(var(--hex-card) / <alpha-value>)',
        fg: 'rgb(var(--hex-fg) / <alpha-value>)',
        mut: 'rgb(var(--hex-mut) / <alpha-value>)',
        dim: 'rgb(var(--hex-dim) / <alpha-value>)',
        accent: 'rgb(var(--hex-accent) / <alpha-value>)',
        hero: 'rgb(var(--hex-hero) / <alpha-value>)',
        skill: 'rgb(var(--hex-skill) / <alpha-value>)',
        exp: 'rgb(var(--hex-exp) / <alpha-value>)',
        proj: 'rgb(var(--hex-proj) / <alpha-value>)',
        cert: 'rgb(var(--hex-cert) / <alpha-value>)',
        edu: 'rgb(var(--hex-edu) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        heading: ['Bricolage Grotesque Variable', 'sans-serif'],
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
