import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

// 纯静态站点，不依赖任何后端接口。部署在子路径下时用 BASE 指定（如 BASE=/AsterStudio/ pnpm build）。
export default defineConfig({
  base: process.env.BASE ?? "/",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  // 每个页面一个入口：首页 index.html，四个二级页面各在自己的目录里
  build: { rollupOptions: { input: Object.fromEntries(["", "asterworm/", "asterstudio/", "asterlab/", "opensource/"].map((dir) => [dir.slice(0, -1) || "main", fileURLToPath(new URL(`./${dir}index.html`, import.meta.url))])) } },
  server: { port: 5190 },
  preview: { port: 5191 },
});
