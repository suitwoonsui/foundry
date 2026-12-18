import nextPluginConfig from "eslint-config-next";

/** @type {import("eslint").Linter.Config[]} */
const eslintConfig = [
  // Archived copies are kept for reference only. They are not part of the app.
  { ignores: ["_archive/**"] },
  ...nextPluginConfig,
];

export default eslintConfig;
