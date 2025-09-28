import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";

export default defineConfig({
  plugins: [pluginReact()],

  tools: {
    rspack: (config) => {
      const newConfig = { ...config, plugins: [...config.plugins] };

      return newConfig;
    },
  },
});
