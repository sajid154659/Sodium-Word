module.exports = {
  content: ['./src/renderer/**/*.{ts,tsx,html}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'sodium-blue': '#3B82F6',
        'glass-white': 'rgba(255,255,255,0.6)',
        'glass-dark': 'rgba(30,30,30,0.6)'
      },
      backdropBlur: {
        xs: '2px',
        sm: '6px'
      },
      borderRadius: {
        xl: '14px'
      }
    }
  },
  plugins: []
}
