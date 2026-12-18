import { execFileSync, spawnSync } from "node:child_process";
let status;
try {
  const output = execFileSync("supabase", ["status", "--output", "json"], {
    encoding: "utf8",
    windowsHide: true,
    shell: process.platform === "win32",
    stdio: ["ignore", "pipe", "pipe"],
  });
  status = JSON.parse(output);
} catch {
  console.error(
    "Start the local Supabase stack before running live auth tests.",
  );
  process.exit(1);
}
const url = status.API_URL ?? status.api_url;
const key =
  status.PUBLISHABLE_KEY ??
  status.ANON_KEY ??
  status.publishable_key ??
  status.anon_key;
if (
  !url ||
  !key ||
  !["127.0.0.1", "localhost"].includes(new URL(url).hostname)
) {
  console.error(
    "Live fixture tests require a loopback Supabase URL and public key.",
  );
  process.exit(1);
}
const result = spawnSync(
  process.platform === "win32" ? "pnpm.cmd" : "pnpm",
  ["exec", "playwright", "test", "--config", "playwright.live.config.ts"],
  {
    stdio: "inherit",
    windowsHide: true,
    shell: process.platform === "win32",
    env: {
      ...process.env,
      APP_ENV: "development",
      VITE_SUPABASE_URL: url,
      VITE_SUPABASE_PUBLISHABLE_KEY: key,
    },
  },
);
process.exit(result.status ?? 1);
