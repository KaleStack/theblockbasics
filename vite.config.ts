import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api/youtube-feed": {
        target: "https://www.youtube.com/feeds/videos.xml?channel_id=UCD5fTF-7u-xRolTs-XK8WHw",
        changeOrigin: true,
        rewrite: () => "",
      },
    },
  },
});
