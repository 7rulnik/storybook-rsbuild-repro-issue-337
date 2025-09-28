import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";

export default defineConfig({
  plugins: [pluginReact()],

  tools: {
    rspack: (config) => {
      const newConfig = {
        ...config,
        module: {...config.module}, // works fine
        plugins: [...config.plugins] // triggers error
      };

      return newConfig;
    },
  },
});
