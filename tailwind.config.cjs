// tailwind.config.cjs
module.exports = {
  content: [
    "./index.html", 
    "./src/*/.{js,ts,jsx,tsx,html}",],
  theme: {
    extend: {
      backgroundImage:{
        "home": "url('assets/bf.jpg')"
      }
    },
  },
  plugins: [],
}