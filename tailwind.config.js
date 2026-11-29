// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./index.html",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette – map to CSS custom properties defined in src/App.tsx
        bg: "var(--bg)",
        panel: "var(--panel)",
        secondary: "var(--secondary)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        accent: "var(--accent)",
        notice: "var(--notice)",
        // Additional colour tokens for demo/legacy usage
        "bg-w": "#eef0f4",
        "accent-w": "#1b3a6b",
        "accent2-w": "#e05c2a",
        "text-w": "#111827",
        // Office theme colours (from PPTX)
        accent1: "#4472C4",
        accent2: "#ED7D31",
        accent3: "#A5A5A5",
        accent4: "#FFC000",
        accent5: "#5B9BD5",
        accent6: "#70AD47",
        "system-grey-dark": "#44546A",
        "system-grey-light": "#E7E6E6",
        "ppt-bg": "#1B1B1B",
        "image-gold": "#F5CD69",
        "image-navy": "#011f63",
        "image-red": "#8B1E1E",
        "image-light-grey-1": "#D9DFE7",
        "image-off-white": "#F8FAFC",
        "image-white-1": "#FFFFFF",
      },
    },
  },
  plugins: [],
};
