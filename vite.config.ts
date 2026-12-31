import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        suplementos: resolve(__dirname, "suplementos.html"),
        embaixador: resolve(__dirname, "embaixador.html"),
        projeto60dias: resolve(__dirname, "projeto60dias.html"),
        entrada: resolve(__dirname, "entrada.html"),
      },
    },
  },
});
