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

test("QA-020 drag rotates beyond one turn, retains orientation and resets", async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.goto("/");
  await expect(page.getByRole("button",{name:"ES",exact:true})).toBeEnabled();
  const stage=page.locator(".hero-sculpture");
  const grab=stage.locator(".sculpture-grab");
  const b=await grab.boundingBox();
  expect(b).not.toBeNull();
  const x=b!.x+b!.width*.1,y=b!.y+b!.height*.5;
  await page.mouse.move(x,y);
  await page.mouse.down();
  await expect(stage).toHaveAttribute("data-dragging","true");
  await page.mouse.move(x+340,y-70,{steps:10});
  await page.mouse.up();
  await expect(stage).not.toHaveAttribute("data-dragging","true");
  const rotation=await stage.evaluate(el=>({x:parseFloat(el.style.getPropertyValue("--tilt-x")),y:parseFloat(el.style.getPropertyValue("--tilt-y"))}));
  expect(rotation.y).toBeGreaterThan(360);
  expect(rotation.x).toBeGreaterThan(70);
  await page.mouse.move(2,2);
  expect(await stage.evaluate(el=>parseFloat(el.style.getPropertyValue("--tilt-y")))).toBe(rotation.y);
  await page.getByRole("button",{name:"Restablecer",exact:true}).click();
  await expect(stage).not.toHaveAttribute("data-rotated","true");
  expect(await stage.evaluate(el=>el.style.getPropertyValue("--tilt-y"))).toBe("");
});

test("QA-021 keyboard can rotate with reduced motion", async ({page}) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/");
  const stage=page.locator(".hero-sculpture");
  await expect(page.getByRole("button",{name:"ES",exact:true})).toBeEnabled();
  await stage.focus();
  const pivot=stage.locator(".sculpture-pivot");
  const before=await pivot.evaluate(el=>getComputedStyle(el).transform);
  await page.keyboard.press("ArrowRight");
  await expect.poll(()=>pivot.evaluate(el=>getComputedStyle(el).transform)).not.toBe(before);
  await page.keyboard.press("Home");
  await expect.poll(()=>pivot.evaluate(el=>getComputedStyle(el).transform)).toBe(before);
});

test.describe("touch rotation",()=>{
  test.use({hasTouch:true,isMobile:true,viewport:{width:390,height:844}});
  test("QA-022 touch drag rotates the sculpture without moving the page",async ({page})=>{
    await page.goto("/");
    await expect(page.getByRole("button",{name:"ES",exact:true})).toBeEnabled();
    const stage=page.locator(".hero-sculpture");
    const grab=stage.locator(".sculpture-grab");
    await grab.scrollIntoViewIfNeeded();
    const b=await grab.boundingBox();
    expect(b).not.toBeNull();
    const x=b!.x+b!.width*.25,y=b!.y+b!.height*.6;
    const originalScroll=await page.evaluate(()=>window.scrollY);
    const session=await page.context().newCDPSession(page);
    try{
      await session.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x,y}]});
      await session.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x:x+100,y:y-45}]});
      await session.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
    }finally{await session.detach()}
    await expect(stage).toHaveAttribute("data-rotated","true");
    expect(await stage.evaluate(el=>parseFloat(el.style.getPropertyValue("--tilt-y")))).toBeGreaterThan(50);
    expect(await page.evaluate(()=>window.scrollY)).toBe(originalScroll);
  });
});

test("QA-023 autonomous infinite twist pauses and resumes without user drag",async ({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.setViewportSize({width:1440,height:900});
  await page.goto("/");
  await expect(page.getByRole("button",{name:"ES",exact:true})).toBeEnabled();
  const stage=page.locator(".hero-sculpture");
  const pivot=stage.locator(".sculpture-pivot");
  await expect(pivot).toHaveCSS("animation-name","mt-infinity");
  await expect(pivot).toHaveCSS("animation-iteration-count","infinite");
  await expect(pivot).toHaveCSS("animation-duration","18s");
  const initial=await pivot.evaluate(el=>getComputedStyle(el).transform);
  await expect.poll(()=>pivot.evaluate(el=>getComputedStyle(el).transform)).not.toBe(initial);
  await page.getByRole("button",{name:"Pausar",exact:true}).click();
  await expect(pivot).toHaveCSS("animation-play-state","paused");
  // The paused animation's clock must remain stable, independent of transform interpolation.
  const paused=await pivot.evaluate(async el=>{
    const spin=el.getAnimations().find(animation=>"animationName" in animation && animation.animationName==="mt-infinity");
    if(!spin)throw new Error("Infinite animation not found");
    await spin.ready;
    const before=spin.currentTime;
    await new Promise(resolve=>setTimeout(resolve,250));
    return {before,after:spin.currentTime,state:spin.playState};
  });
  expect(paused.state).toBe("paused");
  expect(paused.after).toBe(paused.before);
  await page.getByRole("button",{name:"Reanudar",exact:true}).click();
  await expect(pivot).toHaveCSS("animation-play-state","running");
  await expect.poll(()=>pivot.evaluate(el=>el.getAnimations().find(animation=>"animationName" in animation && animation.animationName==="mt-infinity")?.currentTime)).not.toBe(paused.before);
});

test("QA-024 desktop sidebar expands, navigates and collapses",async ({page})=>{
  await page.setViewportSize({width:1440,height:900});
  await page.goto("/");
  const toggle=page.getByRole("button",{name:"Expandir barra lateral"});
  await expect(toggle).toBeVisible();
  const nav=page.getByRole("navigation",{name:"Principal",exact:true});
  await expect(nav.getByRole("link")).toHaveCount(6);
  await toggle.click();
  await expect(page.getByRole("button",{name:"Colapsar barra lateral"})).toHaveAttribute("aria-expanded","true");
  await expect(nav.getByText("Proyectos",{exact:true})).toHaveCSS("opacity","1");
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await nav.getByRole("link",{name:"Proyectos",exact:true}).click();
  await expect(page).toHaveURL(/#proyectos$/);
  await expect(toggle).toHaveAttribute("aria-expanded","false");
});
