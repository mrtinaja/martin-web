import { test, expect } from "@playwright/test";

const inbox = "martwin.innovation@gmail.com";
const linkedin = "https://www.linkedin.com/company/martwin/";

for (const locale of ["es", "en"] as const) {
  test(`QA-017 commercial contact channels (${locale})`, async ({ page }) => {
    await page.goto("/");
    if (locale === "en") await page.getByRole("button", { name: "EN", exact: true }).click();
    const main = page.locator("#contacto");
    await expect(main.getByRole("link", { name: locale === "es" ? "Escribinos por correo" : "Email us", exact: true })).toHaveAttribute("href", `mailto:${inbox}`);
    await expect(main.getByRole("link", { name: locale === "es" ? "MarTwin en LinkedIn" : "MarTwin on LinkedIn", exact: true })).toHaveAttribute("href", linkedin);

    const submissions: string[] = [];
    page.on("request", request => { if (!["GET", "HEAD"].includes(request.method())) submissions.push(request.url()); });
    await main.locator('input[name="name"]').fill("Cliente & QA");
    await main.locator('input[name="email"]').fill("qa@example.com");
    await main.locator('select[name="topic"]').selectOption("1");
    const message = "Consulta sobre integración? Sí & QA.\nSegunda línea.";
    await main.locator('textarea[name="message"]').fill(message);
    await main.locator('button[type="submit"]').click();

    const send = main.getByRole("link", { name: locale === "es" ? "Abrir correo con la consulta" : "Open email with inquiry", exact: true });
    await expect(send).toBeVisible();
    const href = await send.getAttribute("href");
    expect(href).toBeTruthy();
    const mail = new URL(href!);
    expect(mail.protocol).toBe("mailto:");
    expect(mail.pathname).toBe(inbox);
    expect(mail.searchParams.get("subject")).toBe(locale === "es" ? "Consulta comercial — MarTwin" : "Business inquiry — MarTwin");
    expect(mail.searchParams.get("body")).toContain(message);
    expect(mail.searchParams.get("body")).toContain("qa@example.com");
    expect(mail.searchParams.get("body")).toContain("Cliente & QA");
    expect(submissions).toEqual([]);
    // Only inspect the mail link. Never launch the user's mail application or send a message in CI.
  });
}
