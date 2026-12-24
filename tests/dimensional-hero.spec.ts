import { test, expect } from "@playwright/test";

test("QA-018 dimensional hero responds to mouse and returns to rest", async ({page}, info) => {
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.setViewportSize({width:1440,height:900});
  await page.goto("/");
  await expect(page.getByRole("button",{name:"ES",exact:true})).toBeEnabled();
  const stage=page.locator(".hero-sculpture");
  const pivot=stage.locator(".sculpture-pivot");
  await expect(stage.locator(".sculpture-slice")).toHaveCount(4);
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
  const startingYaw=await stage.evaluate(el=>parseFloat(el.style.getPropertyValue("--tilt-y")));
  await page.mouse.move(x-340,y-70,{steps:10});
  await page.mouse.up();
  await expect(stage).not.toHaveAttribute("data-dragging","true");
  const rotation=await stage.evaluate(el=>({x:parseFloat(el.style.getPropertyValue("--tilt-x")),y:parseFloat(el.style.getPropertyValue("--tilt-y"))}));
  expect(startingYaw-rotation.y).toBeGreaterThan(360);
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
  await expect(pivot).toHaveCSS("animation-duration","24s");
  const initial=await pivot.evaluate(el=>getComputedStyle(el).transform);
  await expect.poll(()=>pivot.evaluate(el=>getComputedStyle(el).transform)).not.toBe(initial);
  await expect(stage.locator("..").locator(".sculpture-controls")).toHaveCSS("opacity","0");
  await stage.hover();
  await expect(stage.locator("..").locator(".sculpture-controls")).toHaveCSS("opacity","1");
  await expect(page.getByRole("button",{name:"Pausar",exact:true})).toHaveCSS("font-size","0px");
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

test("QA-024 desktop floating dock stays compact, reveals its labels and navigates",async ({page})=>{
  await page.setViewportSize({width:1440,height:900});
  await page.goto("/");
  const nav=page.getByRole("navigation",{name:"Principal",exact:true});
  await expect(nav.getByRole("link")).toHaveCount(6);
  const dock=await nav.boundingBox(),hero=await page.locator(".hero-content").boundingBox();
  expect(dock!.width).toBeLessThanOrEqual(60);
  expect(dock!.x+dock!.width).toBeLessThan(hero!.x);
  const project=nav.getByRole("link",{name:"Proyectos",exact:true});
  const label=project.locator(".mt-sidebar-label");
  await expect(label).toHaveCSS("opacity","0");
  await project.focus();
  await expect(label).toHaveCSS("opacity","1");
  expect((await nav.boundingBox())!.width).toBe(dock!.width);
  await project.press("Enter");
  await expect(page).toHaveURL(/#proyectos$/);
  await expect(project).toHaveAttribute("aria-current","location");
});

test("QA-025 genuine WebGL Möbius has reversed closed seam and one closed edge",async({page})=>{
  await page.goto("/moebius.html");
  const stage=page.locator("#stage");
  await expect(stage).toHaveAttribute("data-ready","true",{timeout:20000});
  expect(Number(await stage.getAttribute("data-seam-error"))).toBeLessThan(1e-10);
  expect(Number(await stage.getAttribute("data-boundary-error"))).toBeLessThan(1e-10);
  await expect(stage).toHaveAttribute("data-renderer","webgl");
  expect(Number(await stage.getAttribute("data-triangles"))).toBe(192*24*2);
  await expect(stage).toHaveAttribute("data-double-side","true");
  await expect(stage.locator("canvas")).toBeVisible();
  await expect(stage).toHaveAttribute("data-playing","false");
  const angle=await stage.getAttribute("data-rotation");
  await page.getByRole("button",{name:"Reanudar giro"}).click();
  await expect.poll(()=>stage.getAttribute("data-rotation")).not.toBe(angle);
  await page.getByRole("button",{name:"Pausar giro"}).click();
  await expect(stage).toHaveAttribute("data-playing","false");
  await page.getByRole("button",{name:"Resaltar borde"}).click();
  await expect(page.getByRole("button",{name:"Resaltar borde"})).toHaveAttribute("aria-pressed","false");
});
test("QA-026 official logo is the default visual and no graphics-heavy engine is loaded",async({page})=>{
  const requests:string[]=[];
  page.on("request",request=>requests.push(request.url()));
  await page.goto("/");
  await expect(page.locator(".hero-sculpture")).toHaveAttribute("data-renderer","css");
  await expect(page.getByRole("img",{name:/Símbolo de MarTwin/})).toBeVisible();
  await expect(page.locator(".hero-sculpture .sculpture-slice")).toHaveCount(4);
  await expect(page.locator(".mt-mobius-frame,canvas")).toHaveCount(0);
  expect(requests.filter(url=>/\/moebius\.html|\/vendor\/three\//.test(url))).toEqual([]);
});

test("QA-027 WebGL blocked: mathematical Canvas 3D fallback starts and rotates",async({page})=>{
  await page.addInitScript(()=>{
    const original=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(this:HTMLCanvasElement,kind:string,...args:unknown[]){
      if(kind.startsWith("webgl"))return null;
      return Reflect.apply(original,this,[kind,...args]);
    } as typeof original;
  });
  await page.goto("/moebius.html");
  const stage=page.locator("#stage");
  await expect(stage).toHaveAttribute("data-ready","true");
  await expect(stage).toHaveAttribute("data-renderer","canvas");
  expect(Number(await stage.getAttribute("data-seam-error"))).toBeLessThan(1e-10);
  expect(Number(await stage.getAttribute("data-boundary-error"))).toBeLessThan(1e-10);
  const painted=await stage.locator("canvas").evaluate(el=>{
    const c=el as HTMLCanvasElement,ctx=c.getContext("2d")!;
    const pixels=ctx.getImageData(0,0,c.width,c.height).data;
    let count=0;for(let i=3;i<pixels.length;i+=4)if(pixels[i]>0)count++;
    return count;
  });
  expect(painted).toBeGreaterThan(1000);
  const angle=await stage.getAttribute("data-rotation");
  await page.getByRole("button",{name:"Reanudar giro"}).click();
  await expect.poll(()=>stage.getAttribute("data-rotation")).not.toBe(angle);
  await page.getByRole("button",{name:"Pausar giro"}).click();
  await expect(stage).toHaveAttribute("data-playing","false");
});

test("QA-028 the automatic logo rotation pauses offscreen and resumes on return",async({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.setViewportSize({width:1440,height:900});
  await page.goto("/");
  const stage=page.locator(".hero-sculpture"),pivot=stage.locator(".sculpture-pivot");
  await expect(pivot).toHaveCSS("animation-play-state","running");
  await page.locator("#contacto").scrollIntoViewIfNeeded();
  await expect(stage).toHaveAttribute("data-visible","false");
  await expect(pivot).toHaveCSS("animation-play-state","paused");
  await stage.scrollIntoViewIfNeeded();
  await expect(stage).toHaveAttribute("data-visible","true");
  await expect(pivot).toHaveCSS("animation-play-state","running");
});

test("QA-029 brand sculpture remains a subtle accent at desktop and mobile widths",async({page})=>{
  for(const width of [1440,1024,390,320]){
    await page.setViewportSize({width,height:900});
    await page.goto("/");
    const stage=page.locator(".hero-sculpture");
    await expect(stage).toBeVisible();
    const bounds=await stage.boundingBox();
    expect(bounds!.width).toBeLessThanOrEqual(width>900?176:152);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});
