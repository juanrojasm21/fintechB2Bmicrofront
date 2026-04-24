const baseConfig = require("../packages/ui-core/tailwind.config.js");

/** @type {import('tailwindcss').Config} */
module.exports = {
  ...baseConfig,
  content: [
    "./src/**/*.{ts,tsx}",
    "./public/index.html",
    "../packages/ui-core/src/**/*.{ts,tsx}",
  ],
};
