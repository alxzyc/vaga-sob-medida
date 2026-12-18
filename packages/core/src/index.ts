import { z } from "zod";
export type { Database } from "./database.generated";
export const credentialsSchema = z.object({
  email: z.email(),
  password: z.string().min(12).max(128),
});
export const loginSchema = credentialsSchema.extend({
  password: z.string().min(1).max(128),
});
export const emailSchema = credentialsSchema.pick({ email: true });
export const passwordSchema = credentialsSchema.pick({ password: true });
export const authFormSchemas = {
  login: loginSchema,
  signup: credentialsSchema,
  reset: credentialsSchema.extend({ password: z.string() }),
  update: credentialsSchema.extend({ email: z.string() }),
};
export type Credentials = z.infer<typeof credentialsSchema>;
export function formatDate(value: string, timezone = "America/Sao_Paulo") {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "medium",
    timeZone: timezone,
  }).format(new Date(value));
}
export function publicConfiguration(
  url: string | undefined,
  key: string | undefined,
) {
  if (!url || !key) return null;
  const parsed = z.url().safeParse(url);
  if (!parsed.success) return null;
  const target = new URL(url);
  if (
    target.username ||
    target.password ||
    (target.protocol !== "https:" &&
      !(
        target.protocol === "http:" &&
        ["localhost", "127.0.0.1"].includes(target.hostname)
      ))
  )
    return null;
  if (key.startsWith("sb_secret_")) return null;
  if (key.startsWith("sb_publishable_")) return { url, key };
  // Legacy JWT keys must explicitly declare the anonymous role.
  try {
    const payload = key.split(".")[1];
    if (!payload) return null;
    const data: unknown = JSON.parse(
      atob(payload.replace(/-/g, "+").replace(/_/g, "/")),
    );
    if (z.object({ role: z.literal("anon") }).safeParse(data).success)
      return { url, key };
  } catch {
    /* Invalid keys fail closed. */
  }
  return null;
}
