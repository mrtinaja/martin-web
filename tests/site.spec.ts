import {test,expect} from "@playwright/test";
test("all six sections and bilingual navigation",async({page})=>{await page.goto("/");await expect(page.getByRole("heading",{level:1})).toContainText("Tecnología que");for(const id of ["inicio","servicios","nosotros","proyectos","metodologia","contacto"])await expect(page.locator("#"+id)).toBeAttached();await page.getByRole("button",{name:"EN",exact:true}).click();await expect(page.getByRole("heading",{level:1})).toContainText("Technology that");await expect(page.locator("html")).toHaveAttribute("lang","en");await page.reload();await expect(page.getByRole("heading",{level:1})).toContainText("Technology that");});
test("brief preparation and download without sending",async({page})=>{await page.goto("/");await page.getByLabel("Nombre",{exact:true}).fill("Test MarTwin");await page.getByLabel("Correo",{exact:true}).fill("test@example.com");await page.getByLabel("Área de interés").selectOption("0");await page.getByLabel("Contanos sobre tu proyecto").fill("Proyecto de prueba");await page.getByRole("button",{name:"Preparar consulta"}).click();await expect(page.getByText("Tu consulta está lista.")).toBeVisible();const downloadPromise=page.waitForEvent("download");await page.getByRole("button",{name:"Descargar brief"}).click();const download=await downloadPromise;expect(download.suggestedFilename()).toBe("MarTwin-brief.txt");});
test("mobile menu",async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto("/");await page.getByRole("button",{name:"Abrir menú"}).click();await page.getByRole("navigation",{name:"Principal"}).getByRole("link",{name:"Servicios"}).click();await expect(page.getByRole("button",{name:"Abrir menú"})).toHaveAttribute("aria-expanded","false");expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);});
test("brand v1.1 assets and mobile header",async({page})=>{
  await page.setViewportSize({width:320,height:844});
  await page.goto("/");
  const logo=page.locator(".header .brand img");
  await expect(logo).toHaveAttribute("src","/brand/martwin-horizontal-compact-dark.svg");
  await expect(logo).toBeVisible();
  await expect(page.locator(".hero-mark")).toHaveAttribute("src","/martwin-mark.svg");
  await expect(page.locator("link[rel=apple-touch-icon]")).toHaveAttribute("href","/brand/apple-touch-icon.png");
  expect(await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue("--mt-teal").trim().toLowerCase())).toBe("#18c3b8");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
