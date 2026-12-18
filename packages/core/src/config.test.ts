import { describe, expect, it } from "vitest";
import { credentialsSchema, formatDate, publicConfiguration } from "./index";
describe("public configuration", () => {
  it("fails closed for missing configuration and server secrets", () => {
    expect(publicConfiguration(undefined, undefined)).toBeNull();
    expect(
      publicConfiguration("https://example.supabase.co", "sb_secret_sensitive"),
    ).toBeNull();
    const secret = `eyJhbGciOiJIUzI1NiJ9.${btoa(JSON.stringify({ role: "service_role" }))}.signature`;
    expect(
      publicConfiguration("https://example.supabase.co", secret),
    ).toBeNull();
  });
  it("accepts publishable configuration and local development", () => {
    expect(
      publicConfiguration("https://example.supabase.co", "sb_publishable_test"),
    ).not.toBeNull();
    expect(
      publicConfiguration("http://127.0.0.1:54321", "sb_publishable_test"),
    ).not.toBeNull();
  });
  it("rejects insecure remote hosts and embedded credentials", () => {
    expect(
      publicConfiguration("http://example.com", "sb_publishable_test"),
    ).toBeNull();
    expect(
      publicConfiguration(
        "https://user:password@example.com",
        "sb_publishable_test",
      ),
    ).toBeNull();
  });
});
it("requires a valid email and a twelve-character registration password", () => {
  expect(
    credentialsSchema.safeParse({ email: "invalid", password: "123456789012" })
      .success,
  ).toBe(false);
  expect(
    credentialsSchema.safeParse({
      email: "person@example.com",
      password: "short",
    }).success,
  ).toBe(false);
  expect(
    credentialsSchema.safeParse({
      email: "person@example.com",
      password: "safe-passphrase-12",
    }).success,
  ).toBe(true);
});
it("formats UTC instants in the configured IANA timezone", () => {
  expect(formatDate("2026-12-18T01:00:00Z")).toContain("17");
  expect(formatDate("2026-12-18T01:00:00Z", "UTC")).toContain("18");
});
