import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  if (
    env.APP_ENV === "production" &&
    (!env.VITE_SUPABASE_URL || !env.VITE_SUPABASE_PUBLISHABLE_KEY)
  )
    throw new Error("Production requires Supabase configuration");
  if (env.APP_ENV === "production" && env.AI_PROVIDER === "mock")
    throw new Error("Mock AI is forbidden in production");
  return {
    plugins: [react(), tailwind()],
    server: { port: 5173 },
    build: { target: "es2022" },
  };
});
