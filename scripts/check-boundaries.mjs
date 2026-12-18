import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (
    await Promise.all(
      entries
        .filter((e) => !["node_modules", "dist"].includes(e.name))
        .map((e) =>
          e.isDirectory()
            ? walk(path.join(dir, e.name))
            : path.join(dir, e.name),
        ),
    )
  ).flat();
}
for (const file of await walk("packages")) {
  if (!/\.[cm]?[jt]sx?$/.test(file)) continue;
  const source = await readFile(file, "utf8");
  const owner = file.split(path.sep)[1];
  for (const match of source.matchAll(
    /(?:\bfrom\s+|\bimport\s*\(\s*|\bimport\s+)['"]([^'"]+)['"]/g,
  )) {
    const target = match[1];
    if (target.includes("apps/") || target.includes("@vagasobmedida/web"))
      throw new Error(`Package imports app: ${file}`);
    if (
      target.startsWith("@vagasobmedida/") &&
      (owner === "core" || target !== "@vagasobmedida/core")
    )
      throw new Error(`Forbidden package import: ${file}`);
    if (
      target.startsWith(".") &&
      !path
        .resolve(path.dirname(file), target)
        .startsWith(path.resolve("packages", owner) + path.sep)
    )
      throw new Error(`Relative boundary escape: ${file}`);
    if (owner === "core" && /^(node:|https?:|@supabase\/)/.test(target))
      throw new Error(`Core must have zero I/O: ${file}`);
  }
}
console.log("Package boundaries passed.");
