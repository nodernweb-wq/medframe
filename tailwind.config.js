/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B1A4B", "navy-deep": "#071138", ink: "#0E1B4D", aqua: "#12B5CF", "aqua-dark": "#0A97AF",
        mist: "#EAF3F3", "mist-2": "#F3F9F9", mute: "#4F5F80", line: "#D3E1E3",
      },
      fontFamily: { body: ["var(--f-body)", "system-ui", "sans-serif"], head: ["var(--f-head)", "Georgia", "serif"] },
      transitionTimingFunction: { spring: "cubic-bezier(0.23, 1, 0.32, 1)" },
    },
  },
  plugins: [],
};
