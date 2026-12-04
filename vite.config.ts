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

const config = defineConfig(({ mode }) => ({
  resolve: { tsconfigPaths: true },
  envPrefix: ["VITE_", "PUBLIC_"],
  test: {
    exclude: [...configDefaults.exclude, "tests/e2e/**"],
  },
  plugins: [
    ...(mode === "og-render" ? [] : [devtools()]),
    tailwindcss(),
    mdx({
      providerImportSource: "@mdx-js/react",
      remarkPlugins: [remarkFrontmatter, remarkGfm],
    }),
    tanstackStart({
      pages: [
        { path: "/og-card" },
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
}));

export default config;
