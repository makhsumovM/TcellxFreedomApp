/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        bg: '#0D0D0F',
        card: '#1C1C1E',
        accent: '#7B5EA7',
        'accent-light': '#9B7FD4',
        muted: '#8E8E93',
      },
    },
  },
  plugins: [],
}
