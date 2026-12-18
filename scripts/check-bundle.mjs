import { readdir, readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
const dir = "apps/web/dist/assets";
let total = 0;
for (const file of await readdir(dir)) {
  if (!file.endsWith(".js")) continue;
  const content = await readFile(`${dir}/${file}`, "utf8");
  if (
    /sb_secret_[A-Za-z0-9_-]+|sk-proj-[A-Za-z0-9_-]+|"role"\s*:\s*"service_role"/.test(
      content,
    )
  )
    throw new Error(`Secret pattern in ${file}`);
  for (const match of content.matchAll(
    /eyJ[A-Za-z0-9_-]+\.([A-Za-z0-9_-]+)\.[A-Za-z0-9_-]+/g,
  )) {
    try {
      if (
        JSON.parse(Buffer.from(match[1], "base64url").toString()).role ===
        "service_role"
      )
        throw new Error(`Service role key in ${file}`);
    } catch (error) {
      if (error.message.startsWith("Service role")) throw error;
    }
  }
  const bytes = gzipSync(content).length;
  total += bytes;
  console.log(`${file}: ${(bytes / 1024).toFixed(1)} KiB gzip`);
}
console.log(
  `All JavaScript: ${(total / 1024).toFixed(1)} KiB gzip (includes lazy routes).`,
);
// Until larger feature chunks are introduced, enforce the stricter all-chunk budget.
if (total > 200 * 1024)
  throw new Error("JavaScript exceeds the 200 KiB gzip budget");
