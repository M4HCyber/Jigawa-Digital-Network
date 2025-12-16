/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    fontFamily: {
      inter: ["Inter", "sans-serif"],
      figtree: ["Figtree", "sans-serif"],
    },
    colors: {
      // Surface
      "bg-grey-50": "#f9fafb",
      "bg-surface": "#fdfefe",
      "bg-grey-100": "#f3f4f6",
      "bg-highlight": "#ccfbf1",
      overlay: "#00000001",
      "overlay-dark": "#00000060",
      "grey-800-inverse": "#1f2937",

      // Text
      "grey-900-primary": "#111827",
      "grey-700-secondary": "#374151",
      "grey-400-muted": "#9ca3af",
      "white-foreground": "#ffffff",
      "primary-600-link": "#059669",
      "primary-400-brand": "#34d399",
      success: "#16a34a",
      error: "#dc2626",

      // Action
      primary: "#10b981", // Primary 500
      "primary-hover": "#059669", // Primary 600
      "primary-active": "#047857", // Primary 700
      secondary: "#14b8a6", // Secondary 500
      "secondary-hover": "#0d9488", // Secondary 600
      "secondary-active": "#0d9488", // Secondary 600

      // Border
      "border-subtle": "#e5e7eb", // Grey 200
      "border-muted": "#9ca3af", // Grey 400
      "border-brand": "#ecfdf5", // Primary 50

      // Icon
      "icon-default": "#374151",
      "icon-active": "#10b981",
      "icon-disabled": "#d1d5db",
      "icon-inverse": "#ffffff",
      "icon-success": "#16a34a",
      "icon-error": "#dc2626",

      // State
      "state-hover": "#f3f4f6",
      "state-active": "#e5e7eb",
      "state-focus": "#10b981",
      "state-disabled": "#e5e7eb",

      // Dark Theme
      dark: {
        surface: "#111827",
        "surface-alt": "#1f2937",
        secondary: "#374151",
        highlight: "#0f766e",
        overlay: "rgba(0, 0, 0, 0.004)",
        inverse: "#f9fafb",

        text: {
          primary: "#f9fafb",
          secondary: "#d1d5db",
          muted: "#4b5563",
          foreground: "#ffffff",
          link: "#6ee7b7",
          brand: "#34d399",
          success: "#b2ec5d",
          error: "#dc2626",
        },

        action: {
          primary: "#10b981",
          "primary-hover": "#059669",
          "primary-active": "#047857",
          secondary: "#14b8a6",
          "secondary-hover": "#14b8a6",
          "secondary-active": "#0f766e",
        },

        border: {
          subtle: "#374151",
          muted: "#4b5563",
          brand: "#065f46",
        },

        icon: {
          default: "#d1d5db",
          active: "#10b981",
          disabled: "#4b5563",
          inverse: "#111827",
          success: "#16a34a",
          error: "#dc2626",
        },

        state: {
          hover: "#374151",
          active: "#4b5563",
          focus: "#10b981",
          disabled: "#4b5563",
        },
      },
    },

    boxShadow: {
      "3p": "0px 2px 4px rgba(237, 241, 245, 0.03)",
      "5p": "0px 2px 4px rgba(237, 241, 245, 0.05)",
      "6p": "0px 2px 6px rgba(237, 241, 245, 0.06)",
      "8p": "0px 4px 8px rgba(237, 241, 245, 0.08)",
      "10p": "0px 4px 10px rgba(237, 241, 245, 0.10)",
      "14p": "0px 6px 14px rgba(237, 241, 245, 0.14)",
      "18p": "0px 8px 18px rgba(237, 241, 245, 0.18)",

      // Dark shadows
      "dark-3p": "0px 2px 4px rgba(10, 13, 18, 0.03)",
      "dark-5p": "0px 2px 4px rgba(10, 13, 18, 0.05)",
      "dark-6p": "0px 2px 6px rgba(10, 13, 18, 0.06)",
      "dark-8p": "0px 4px 8px rgba(10, 13, 18, 0.08)",
      "dark-10p": "0px 4px 10px rgba(10, 13, 18, 0.10)",
      "dark-14p": "0px 6px 14px rgba(10, 13, 18, 0.14)",
      "dark-18p": "0px 8px 18px rgba(10, 13, 18, 0.18)",
    },

    borderRadius: {
      xl: "1rem",
      "2xl": "1.5rem",
      round: "50%",
    },

    borderWidth: {
      3: "3px",
      6: "6px",
      10: "10px",
    },

    extend: {},
  },
  plugins: [],
};
