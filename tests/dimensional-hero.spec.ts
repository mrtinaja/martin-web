import { test, expect } from "@playwright/test";

test("QA-018 dimensional hero responds to mouse and returns to rest", async ({page}, info) => {
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.setViewportSize({width:1440,height:900});
  await page.goto("/");
  await expect(page.getByRole("button",{name:"ES",exact:true})).toBeEnabled();
  const stage=page.locator(".hero-sculpture");
  const pivot=stage.locator(".sculpture-pivot");
  await expect(stage.locator(".sculpture-slice")).toHaveCount(18);
  const bounds=await stage.boundingBox();
  expect(bounds).not.toBeNull();
  await page.mouse.move(bounds!.x+bounds!.width*.8,bounds!.y+bounds!.height*.3);
  await expect.poll(()=>stage.evaluate(el=>el.style.getPropertyValue("--tilt-y"))).not.toBe("");
  await expect.poll(()=>pivot.evaluate(el=>getComputedStyle(el).transformStyle)).toBe("preserve-3d");
  await page.mouse.move(2,2);
  await expect.poll(()=>stage.evaluate(el=>el.style.getPropertyValue("--tilt-y"))).toBe("");
  await expect(page.getByRole("img",{name:/Símbolo de MarTwin/})).toBeVisible();
  await info.attach("desktop-hero",{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});
});

test("QA-019 reduced motion keeps dimensional artwork static and responsive", async ({page}, info) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  const stage=page.locator(".hero-sculpture");
  await expect(stage).toBeVisible();
  await expect(page.getByRole("button",{name:"ES",exact:true})).toBeEnabled();
  await stage.scrollIntoViewIfNeeded();
  const pivot=stage.locator(".sculpture-pivot");
  await expect.poll(()=>pivot.evaluate(el=>getComputedStyle(el).animationName)).toBe("none");
  const before=await pivot.evaluate(el=>getComputedStyle(el).transform);
  const bounds=await stage.boundingBox();
  expect(bounds).not.toBeNull();
  await page.mouse.move(bounds!.x+bounds!.width*.8,bounds!.y+bounds!.height*.3);
  expect(await pivot.evaluate(el=>getComputedStyle(el).transform)).toBe(before);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await expect(page.getByRole("img",{name:/Símbolo de MarTwin/})).toBeVisible();
  await info.attach("mobile-hero",{body:await page.screenshot({animations:"disabled"}),contentType:"image/png"});
});
