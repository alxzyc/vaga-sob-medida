import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { publicConfiguration } from "../../packages/core/src/index";
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const url =
    env.VITE_SUPABASE_URL ?? env.NEXT_PUBLIC_SUPABASE_URL ?? env.SUPABASE_URL;
  const key =
    env.VITE_SUPABASE_PUBLISHABLE_KEY ??
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    env.SUPABASE_ANON_KEY;
  const config = publicConfiguration(url, key);
  const production =
    env.APP_ENV === "production" || env.VERCEL_ENV === "production";
  if (production && !config)
    throw new Error("Production requires Supabase configuration");
  if (production && env.AI_PROVIDER === "mock")
    throw new Error("Mock AI is forbidden in production");
  return {
    plugins: [react(), tailwind()],
    define: {
      "import.meta.env.VITE_SUPABASE_URL": JSON.stringify(config?.url ?? ""),
      "import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY": JSON.stringify(
        config?.key ?? "",
      ),
    },
    server: { port: 5173 },
    build: { target: "es2022" },
  };
});
