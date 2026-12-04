import mdx from "@mdx-js/rollup";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import { configDefaults, defineConfig } from "vitest/config";
import articleMetadata from "./src/content/article-metadata.json" with {
  type: "json",
};

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    exclude: [...configDefaults.exclude, "tests/e2e/**"],
  },
  plugins: [
    devtools(),
    tailwindcss(),
    mdx({
      providerImportSource: "@mdx-js/react",
      remarkPlugins: [remarkFrontmatter, remarkGfm],
    }),
    tanstackStart({
      pages: [
        ...articleMetadata.map(({ slug }) => ({ path: `/post/${slug}` })),
        {
          path: "/404",
          prerender: { outputPath: "/404.html", autoSubfolderIndex: false },
        },
      ],
      prerender: {
        enabled: true,
      },
    }),
    // react's vite plugin must come after start's vite plugin
    viteReact(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
});

export default config;
