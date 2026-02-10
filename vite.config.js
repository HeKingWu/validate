import { defineConfig } from "vite";

export default defineConfig({
    build: {
        lib: {
            entry: "./src/index.js",
            name: "@heking.wu/validate",
            fileName: (format) => `index.${format}.js`,
            formats: ["es", "cjs", "umd"],
        },
    },
});
