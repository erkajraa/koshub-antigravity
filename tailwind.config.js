/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "secondary-container": "#fdd5bf", background: "#fbf9f5", surface: "#fbf9f5", "on-error": "#ffffff", "tertiary-container": "#3e271e", "on-secondary-fixed-variant": "#5c4131", "surface-container-low": "#f5f3ef", "tertiary-fixed-dim": "#e4beb2", "on-background": "#1b1c1a", "inverse-primary": "#e3beb8", "surface-container-highest": "#e4e2de", "on-tertiary-fixed-variant": "#5b4137", "primary-fixed": "#ffdad4", "surface-container-lowest": "#ffffff", "surface-tint": "#745853", "on-secondary-fixed": "#2b160a", "on-primary-fixed-variant": "#5b403c", "surface-dim": "#dbdad6", "on-tertiary-container": "#ae8d81", "surface-container-high": "#eae8e4", "on-secondary": "#ffffff", "secondary-fixed": "#ffdbc9", "surface-variant": "#e4e2de", "on-primary": "#ffffff", error: "#ba1a1a", secondary: "#765847", "on-primary-container": "#ae8d87", "primary-fixed-dim": "#e3beb8", "outline-variant": "#d3c3c0", "surface-bright": "#fbf9f5", "on-surface": "#1b1c1a", tertiary: "#27130b", "on-surface-variant": "#504442", "tertiary-fixed": "#ffdbce", "on-error-container": "#93000a", "on-tertiary-fixed": "#2b160f", "on-tertiary": "#ffffff", "on-primary-fixed": "#2b1613", "secondary-fixed-dim": "#e6beaa", primary: "#271310", "inverse-on-surface": "#f2f0ed", "error-container": "#ffdad6", "surface-container": "#efeeea", "on-secondary-container": "#785a4a", outline: "#827472", "inverse-surface": "#30312e", "primary-container": "#3e2723"
      },
      borderRadius: {
        DEFAULT: "0.25rem", lg: "0.5rem", xl: "0.75rem", full: "9999px"
      },
      spacing: {
        "stack-md": "32px", "stack-lg": "64px", "margin-desktop": "64px", gutter: "16px", "container-max": "1280px", "margin-mobile": "20px", "stack-sm": "12px", unit: "4px", "2xl": "64px", xl: "40px", md: "16px", lg: "24px", xs: "4px", sm: "8px", margin: "20px"
      },
      fontFamily: {
        "title-sm": ["Inter"], "label-caps": ["Inter"], "headline-md": ["Inter"], "body-md": ["Inter"], "display-lg": ["Inter"], "label-sm": ["Inter"], "body-lg": ["Inter"], "h2-id": ["Inter"], "display-id": ["Inter"], "h3-id": ["Inter"], "label-md": ["Inter"], "h1-id": ["Inter"], "body-sm": ["Inter"]
      },
      fontSize: {
        "title-sm": ["20px", {lineHeight: "28px", fontWeight: "600"}], "label-caps": ["12px", {lineHeight: "16px", letterSpacing: "0.08em", fontWeight: "600"}], "headline-md": ["32px", {lineHeight: "40px", letterSpacing: "-0.01em", fontWeight: "500"}], "body-md": ["16px", {lineHeight: "1.6", fontWeight: "400"}], "display-lg": ["48px", {lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "300"}], "label-sm": ["12px", {lineHeight: "1.2", fontWeight: "500"}], "body-lg": ["18px", {lineHeight: "1.6", fontWeight: "400"}], "h2-id": ["24px", {lineHeight: "1.3", fontWeight: "600"}], "display-id": ["40px", {lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700"}], "h3-id": ["20px", {lineHeight: "1.4", fontWeight: "600"}], "label-md": ["14px", {lineHeight: "1.2", letterSpacing: "0.05em", fontWeight: "600"}], "h1-id": ["32px", {lineHeight: "1.3", fontWeight: "600"}], "body-sm": ["14px", {lineHeight: "1.5", fontWeight: "400"}]
      }
    },
  },
  plugins: [],
}
