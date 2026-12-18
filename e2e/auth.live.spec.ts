import { randomUUID } from "node:crypto";
import { test, expect, type APIRequestContext } from "@playwright/test";
import { m } from "../apps/web/src/messages";

async function emailLink(
  request: APIRequestContext,
  email: string,
  kind: "signup" | "recovery",
) {
  let link = "";
  await expect(async () => {
    const response = await request.get(
      `http://127.0.0.1:54324/api/v1/search?query=${encodeURIComponent(`to:${email}`)}`,
    );
    expect(response.ok()).toBeTruthy();
    const data = (await response.json()) as { messages: Array<{ ID: string }> };
    for (const item of data.messages) {
      const message = await request.get(
        `http://127.0.0.1:54324/api/v1/message/${item.ID}`,
      );
      const body = (await message.json()) as { HTML: string };
      const links = [...body.HTML.matchAll(/href="([^"]+)"/g)].map((match) =>
        match[1]!.replaceAll("&amp;", "&"),
      );
      const candidate = links.find(
        (value) =>
          value.includes("/auth/v1/verify") && value.includes(`type=${kind}`),
      );
      if (candidate) {
        link = candidate;
        break;
      }
    }
    expect(link).not.toBe("");
  }).toPass({ timeout: 20_000, intervals: [250, 500, 1000] });
  // Fixtures may only navigate to the disposable local Auth service.
  expect(new URL(link).origin).toBe("http://127.0.0.1:54321");
  return link;
}

test("real signup, email verification, persistent login, logout and password recovery", async ({
  page,
  request,
}) => {
  const email = `auth-${randomUUID()}@example.test`;
  const password = `${randomUUID()}Aa!`;
  const replacement = `${randomUUID()}Bb!`;
  await page.goto("/criar-conta");
  await page.getByLabel(m.email, { exact: true }).fill(email);
  await page.getByLabel(m.password, { exact: true }).fill(password);
  await page.getByRole("button", { name: m.signup, exact: true }).click();
  await expect(page.getByRole("status")).toHaveText(m.verify);
  await page.goto(await emailLink(request, email, "signup"));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(m.welcome);
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(m.welcome);
  await page.getByRole("button", { name: m.signout }).click();
  await expect(page).toHaveURL(/\/entrar$/);
  await page.getByRole("link", { name: m.forgot }).click();
  await page.getByLabel(m.email).fill(email);
  await page.getByRole("button", { name: m.reset, exact: true }).click();
  await expect(page.getByRole("status")).toHaveText(m.sent);
  await page.goto(await emailLink(request, email, "recovery"));
  await page.getByLabel(m.newPassword).fill(replacement);
  await page.getByRole("button", { name: m.update, exact: true }).click();
  await expect(page.getByRole("status")).toHaveText(m.updated);
  await expect(page.getByText(m.expired)).toHaveCount(0);
  await page.getByRole("link", { name: m.back }).click();
  await page.getByLabel(m.email, { exact: true }).fill(email);
  await page.getByLabel(m.password, { exact: true }).fill(password);
  await page.getByRole("button", { name: m.signin, exact: true }).click();
  await expect(page.getByRole("alert")).toHaveText(m.invalid);
  await page.getByLabel(m.password, { exact: true }).fill(replacement);
  await page.getByRole("button", { name: m.signin, exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(m.welcome);
  await page.getByRole("button", { name: m.signout }).click();
  await expect(page).toHaveURL(/\/entrar$/);
});
