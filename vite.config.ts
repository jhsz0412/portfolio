import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { projectPages } from "./scripts/project-pages.ts"

export default defineConfig({
  base: "/portfolio/",
  plugins: [react(), tailwindcss(), projectPages()],
  resolve: {
    alias: {
    "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
})
