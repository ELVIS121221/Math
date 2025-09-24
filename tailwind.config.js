/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        space: "#0B1D3A",
        panel: "#0f2a53",
        sky: "#00AEEF",
        highlight: "#FFD700",
        alert: "#FF3B3F",
      },
    },
  },
  plugins: [],
};
