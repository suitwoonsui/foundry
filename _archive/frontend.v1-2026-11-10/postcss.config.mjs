const config = {
  // Keep the plugin as a string. Turbopack hands string plugin names to its
  // PostCSS worker, which loads them in plain Node. Importing the plugin
  // instead makes Turbopack bundle lightningcss, and its native binding does
  // not survive that.
  plugins: ["@tailwindcss/postcss"],
};

export default config;
