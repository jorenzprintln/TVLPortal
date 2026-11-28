import { Buffer } from "node:buffer";
import process from "node:process";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import chatHandler from "./api/chat.js";

function localChatApi() {
  return {
    name: "local-chat-api",
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const pathname = new URL(request.url, "http://localhost").pathname;
        if (pathname !== "/api/chat") {
          next();
          return;
        }

        const chunks = [];
        let bodySize = 0;

        for await (const chunk of request) {
          bodySize += chunk.length;
          if (bodySize > 25000) {
            response.statusCode = 413;
            response.setHeader("Content-Type", "application/json");
            response.end(JSON.stringify({ error: "Request body is too large." }));
            return;
          }
          chunks.push(chunk);
        }

        try {
          const rawBody = Buffer.concat(chunks).toString("utf8");
          request.body = rawBody ? JSON.parse(rawBody) : {};
        } catch {
          response.statusCode = 400;
          response.setHeader("Content-Type", "application/json");
          response.end(JSON.stringify({ error: "Request body must be valid JSON." }));
          return;
        }

        const apiResponse = {
          setHeader: (...args) => response.setHeader(...args),
          status(statusCode) {
            response.statusCode = statusCode;
            return this;
          },
          json(data) {
            response.setHeader("Content-Type", "application/json");
            response.end(JSON.stringify(data));
            return this;
          },
        };

        try {
          await chatHandler(request, apiResponse);
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "GEMINI_");
  for (const name of [
    "GEMINI_API_KEY",
    "GEMINI_MODEL",
    "GEMINI_FALLBACK_MODEL",
  ]) {
    if (process.env[name] === undefined && env[name]) {
      process.env[name] = env[name];
    }
  }

  return {
    plugins: [react(), tailwindcss(), localChatApi()],
  };
});