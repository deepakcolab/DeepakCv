// Regenerate portfolio.css: npx tailwindcss@3.4.17 --output ./portfolio.css --minify
module.exports = {
  content: ['./index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        obsidian: '#0B0F19',
        cardDark: '#111827',
        indigoAccent: '#6366F1',
        cyanAccent: '#06B6D4',
      },
      boxShadow: {
        'glow-indigo': '0 0 40px -10px rgba(99, 102, 241, 0.35)',
        'glow-cyan': '0 0 30px -8px rgba(6, 182, 212, 0.3)',
      }
    }
  }
};
