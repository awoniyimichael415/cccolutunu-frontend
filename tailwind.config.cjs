module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        celestial: {
          50: "#eff8ff",
          100: "#dff2ff",
          200: "#bfeaff",
          300: "#99e0ff",
          400: "#70d6ff",
          500: "#66BFFF", // primary light-blue
          600: "#57aee6",
          700: "#3b7fae",
          800: "#2c5d80",
          900: "#153049"
        }
      },
      backgroundImage: {
        'gradient-celestial': 'linear-gradient(135deg, rgba(102,191,255,0.12), rgba(255,255,255,0.8))'
      },
      boxShadow: {
        'soft': '0 8px 30px rgba(16,24,40,0.06)'
      },
      borderRadius: {
        'xl2': '1rem'
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms')
  ]
}

