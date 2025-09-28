/** @type { import('@storybook/react-webpack5').StorybookConfig } */
const config = {
  stories: ["../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  framework: "storybook-react-rsbuild",
  rsbuildFinal: (config) => {
    // Customize the final Rsbuild config here
    return config;
  }
};
export default config;
