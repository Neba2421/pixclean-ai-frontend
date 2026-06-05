import { defineConfig }
from "vite";

import react
from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
base: process.env.VITE_BASE_PATH ||"/pixclean-ai-frontend",

  server: {
    port: 5173
  }
});
