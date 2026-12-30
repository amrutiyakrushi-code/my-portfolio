import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Local dev-server bridge so POST /api/contact runs the exact same
 * Resend serverless handler (./api/contact.js) during `npm run dev`
 * without needing extra CLI tools. Server secrets stay strictly in Node
 * and are NEVER exposed to the browser bundle (no VITE_ prefix).
 */
function localContactApiPlugin(mode) {
  return {
    name: "local-contact-api",
    configureServer(server) {
      const env = loadEnv(mode, process.cwd(), "");
      const serverKeys = [
        "RESEND_API_KEY",
        "CONTACT_TO_EMAIL",
        "RESEND_FROM_EMAIL",
        "SEND_CONFIRMATION_EMAIL",
      ];
      for (const key of serverKeys) {
        if (env[key] && !process.env[key]) {
          process.env[key] = env[key];
        }
      }

      server.middlewares.use("/api/contact", async (req, res, next) => {
        try {
          const mod = await server.ssrLoadModule("/api/contact.js");
          const handler = mod.default;
          if (typeof handler !== "function") {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ ok: false, error: "API handler not found." }));
            return;
          }

          // Express-like minimal helpers expected by Vercel serverless handlers
          res.status = (code) => {
            res.statusCode = code;
            return res;
          };
          res.json = (payload) => {
            res.setHeader("Content-Type", "application/json; charset=utf-8");
            res.end(JSON.stringify(payload));
            return res;
          };

          await handler(req, res);
        } catch (err) {
          console.error("[local-contact-api] Error:", err);
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                ok: false,
                error: "Internal server error while processing your request.",
              })
            );
          } else {
            next(err);
          }
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), localContactApiPlugin(mode)],
  build: {
    target: "es2020",
    sourcemap: false,
  },
}));
