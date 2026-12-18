import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { requestTmdb } from "./server/tmdb.js";
export default defineConfig({
  plugins: [
    react(),
    {
      name: "local-movie-api",
      configureServer(server) {
        server.middlewares.use("/api/tmdb", async (req, res) => {
          const { resource, ...params } = Object.fromEntries(
            new URL(req.url, "http://localhost").searchParams,
          );
          const result = await requestTmdb(resource || "", params);
          res.statusCode = result.status;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(result.body));
        });
      },
    },
  ],
});
