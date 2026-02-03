export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "rgb(var(--brand-primary) / <alpha-value>)",
          secondary: "rgb(var(--brand-secondary) / <alpha-value>)"
        },
        neutral: {
          0: "rgb(var(--neutral-0) / <alpha-value>)",
          1: "rgb(var(--neutral-1) / <alpha-value>)"
        },
        surface: {
          0: "rgb(var(--surface-0) / <alpha-value>)",
          1: "rgb(var(--surface-1) / <alpha-value>)"
        },
        text: {
          0: "rgb(var(--text-0) / <alpha-value>)",
          1: "rgb(var(--text-1) / <alpha-value>)"
        },
        border: {
          0: "rgb(var(--border-0) / <alpha-value>)"
        }
      },
      boxShadow: {
        glass: "0 20px 60px rgba(15, 23, 42, 0.35)"
      }
    }
  },
  plugins: []
};
