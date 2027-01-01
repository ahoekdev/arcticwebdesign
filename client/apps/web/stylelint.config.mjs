/** @type {import("stylelint").Config} */
const stylelintConfig = {
  extends: ["stylelint-config-standard", "stylelint-config-css-modules"],
  ignoreFiles: ["storybook-static/**"],
};

export default stylelintConfig;
