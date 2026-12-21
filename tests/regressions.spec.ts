import {test, expect, type Page} from "@playwright/test";
import {readFile} from "node:fs/promises";

const runtimeErrors = new WeakMap<Page, string[]>();
test.beforeEach(async ({page}) => {
  const errors: string[] = [];
  runtimeErrors.set(page, errors);
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {if (message.type() === "error") errors.push(message.text());});
});
test.afterEach(async ({page}, info) => {
  if (info.title.includes("QA-013") || info.title.includes("QA-016")) {
    await info.attach("rendered-page", {body: await page.screenshot(), contentType: "image/png"});
  }
  expect(runtimeErrors.get(page), "No JavaScript, console or hydration errors").toEqual([]);
});

async function fillContact(page: Page, name = "Cliente de prueba", message = "Necesitamos una aplicación de gestión.") {
  await page.getByLabel("Nombre", {exact:true}).fill(name);
  await page.getByLabel("Correo", {exact:true}).fill("qa@example.com");
  await page.getByLabel("Área de interés").selectOption("1");
  await page.getByLabel("Contanos sobre tu proyecto", {exact:true}).fill(message);
}

test("QA-007 saved English survives hydration, reload and a new page", async ({page, context}) => {
  await page.addInitScript(() => localStorage.setItem("martwin-language", "en"));
  await page.goto("/");
  await expect(page.getByRole("heading", {level:1})).toContainText("Technology that");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByRole("button", {name:"ES", exact:true}).click();
  await page.reload();
  // The initialization script intentionally reseeds EN on reload.
  await expect(page.getByRole("heading", {level:1})).toContainText("Technology that");
  await page.getByRole("button", {name:"ES", exact:true}).click();
  const other = await context.newPage();
  const errors: string[] = [];
  other.on("pageerror", error => errors.push(error.message));
  await other.goto("/");
  await expect(other.getByRole("heading", {level:1})).toContainText("Tecnología que");
  expect(errors).toEqual([]);
  await other.close();
});

test("QA-008 unavailable storage uses Spanish safely", async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(Storage.prototype, "getItem", {value: () => {throw new Error("Storage unavailable");}});
    Object.defineProperty(Storage.prototype, "setItem", {value: () => {throw new Error("Storage unavailable");}});
  });
  await page.goto("/");
  await expect(page.getByRole("heading", {level:1})).toContainText("Tecnología que");
  await page.getByRole("button", {name:"EN", exact:true}).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("QA-009 required fields and invalid email block brief generation", async ({page}) => {
  await page.goto("/");
  await page.getByRole("button", {name:"Preparar consulta", exact:true}).click();
  await expect(page.getByLabel("Nombre", {exact:true})).toBeFocused();
  await expect(page.locator(".brief-result")).toHaveCount(0);
  await fillContact(page);
  await page.getByLabel("Correo", {exact:true}).fill("not-an-email");
  await page.getByRole("button", {name:"Preparar consulta", exact:true}).click();
  await expect(page.getByLabel("Correo", {exact:true})).toBeFocused();
  await expect(page.locator(".brief-result")).toHaveCount(0);
});

test("QA-010 whitespace-only name and message are rejected and can be corrected", async ({page}) => {
  await page.goto("/");
  await fillContact(page, "   ", "   ");
  await page.getByRole("button", {name:"Preparar consulta", exact:true}).click();
  await expect(page.locator(".brief-result")).toHaveCount(0);
  await page.getByLabel("Nombre", {exact:true}).fill("Martín");
  await page.getByRole("button", {name:"Preparar consulta", exact:true}).click();
  await expect(page.locator(".brief-result")).toHaveCount(0);
  await page.getByLabel("Contanos sobre tu proyecto", {exact:true}).fill("Una consulta válida");
  await page.getByRole("button", {name:"Preparar consulta", exact:true}).click();
  await expect(page.getByLabel("Tu consulta está lista.", {exact:true})).toHaveValue(/Una consulta válida/);
});

test("QA-011 downloaded brief preserves content and never sends form data", async ({page}) => {
  const submissions: string[] = [];
  page.on("request", request => {if (!["GET", "HEAD"].includes(request.method())) submissions.push(request.url());});
  await page.goto("/");
  await fillContact(page, "  Martín de prueba  ", "  QA y automatización\nSegunda línea  ");
  await page.getByRole("button", {name:"Preparar consulta", exact:true}).click();
  await expect(page.locator(".brief-result")).toBeFocused();
  const pending = page.waitForEvent("download");
  await page.getByRole("button", {name:"Descargar brief", exact:true}).click();
  const file = await pending;
  expect(file.suggestedFilename()).toBe("MarTwin-brief.txt");
  const text = await readFile((await file.path())!, "utf8");
  expect(text).toContain("Nombre: Martín de prueba\nCorreo: qa@example.com");
  expect(text).toContain("QA y automatización\nSegunda línea");
  expect(submissions).toEqual([]);
});

test("QA-012 mobile menu closes with Escape and restores focus", async ({page}) => {
  await page.setViewportSize({width:390, height:844});
  await page.goto("/");
  const trigger = page.getByRole("button", {name:"Abrir menú", exact:true});
  await trigger.click();
  await expect(page.getByRole("navigation", {name:"Principal", exact:true})).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
});

for (const width of [320,390,768,1440]) {
  test(`QA-013 responsive layout at ${width}px`, async ({page}) => {
    await page.setViewportSize({width, height:844});
    await page.goto("/");
    await expect(page.getByRole("heading", {level:1})).toBeVisible();
    await expect(page.locator(".header .brand img")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.locator("#contacto").scrollIntoViewIfNeeded();
    await expect(page.getByRole("button", {name:"Preparar consulta", exact:true})).toBeVisible();
  });
}

test("QA-014 internal link targets and exported brand images resolve", async ({page, request}) => {
  await page.goto("/");
  const targets = await page.locator('a[href^="#"]').evaluateAll(links => [...new Set(links.map(a => a.getAttribute("href")!.slice(1)))]);
  for (const id of targets) await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);
  const sources = await page.locator("img[src]").evaluateAll(images => [...new Set(images.map(i => i.getAttribute("src")!))]);
  for (const source of sources) expect((await request.get(source)).ok(), source).toBeTruthy();
  await expect.poll(() => page.locator("img").evaluateAll(images => images.every(i => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0))).toBeTruthy();
});

test("QA-015 basic landmarks, keyboard skip link and form labels", async ({page}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("main")).toHaveCount(1);
  await expect(page.getByRole("heading", {level:1})).toHaveCount(1);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", {name:"Ir al contenido", exact:true})).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#inicio$/);
  for (const label of ["Nombre", "Correo", "Área de interés", "Contanos sobre tu proyecto"]) {
    await expect(page.getByLabel(label)).toHaveCount(1);
  }
  expect(await page.locator("img:not([alt])").count()).toBe(0);
});

test("QA-016 English contact and clipboard failure remain usable", async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", {value: {writeText: async () => {throw new Error("Clipboard unavailable");}}}));
  await page.goto("/");
  await page.getByRole("button", {name:"EN", exact:true}).click();
  await page.getByLabel("Name", {exact:true}).fill("Example client");
  await page.getByLabel("Email", {exact:true}).fill("qa@example.com");
  await page.locator('select[name="topic"]').selectOption("0");
  await page.locator('textarea[name="message"]').fill("A web application");
  await page.locator('button[type="submit"]').click();
  await expect(page.locator(".brief-result")).toBeVisible();
  await page.locator(".brief-actions button").first().click();
  await expect(page.locator(".brief-result").getByRole("alert")).toContainText("Clipboard unavailable");
  await expect(page.locator(".brief-result textarea")).toHaveValue(/A web application/);
});
