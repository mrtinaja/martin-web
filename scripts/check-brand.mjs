import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
const html=readFileSync("out/index.html","utf8");
for(const path of ["martwin-mark.svg","brand/martwin-horizontal-compact-dark.svg","brand/martwin-horizontal-dark.svg","brand/martwin-favicon.svg","brand/favicon-32.png","brand/apple-touch-icon.png","favicon.ico"]){
  assert(existsSync("out/"+path),path+" not exported");
  assert(html.includes("/"+path),path+" not referenced in HTML");
}
assert.equal(readFileSync("out/martwin-mark.svg","utf8"),readFileSync("public/brand/martwin-mark-color.svg","utf8"));
for(const path of ["brand/app-icon-192.png","brand/app-icon-512.png","brand/martwin-mark-mono-ice.svg","brand/martwin-horizontal-light.svg"]) assert(existsSync("out/"+path));
const tokens=readFileSync("design-system/tokens.css","utf8");
for(const color of ["#081820","#102F40","hsl(176, 78%, 30.96%)","#18C3B8","#F0F6F8"]) assert(tokens.includes(color),color);
assert(html.includes("dos cintas curvas entrelazadas"));
const spec=JSON.parse(readFileSync("design-system/tokens.json","utf8"));
for(const [variable,value] of Object.entries({
  "--mt-mark-stage":spec.depth.markStage.$value.value+"px",
  "--mt-mark-stage-mobile":spec.depth.markStageMobile.$value.value+"px",
  "--mt-motion-reveal":spec.motion.reveal.$value.value+"ms",
  "--mt-motion-infinite":spec.motion.infinite.$value.value+"ms",
  "--mt-depth-perspective":spec.depth.perspective.$value.value+"px",
  "--mt-depth-pitch":spec.depth.pitch.$value+"deg",
  "--mt-depth-yaw":spec.depth.yaw.$value+"deg",
  "--mt-depth-twist":spec.depth.twist.$value+"deg",
}))assert(tokens.includes(variable+": "+value+";"),variable+" drifted from tokens.json");
assert(html.includes("hero-sculpture"),"Dimensional signature missing");
for(const path of ["moebius.html","vendor/three/three.module.js","vendor/three/three.core.js","vendor/three/LICENSE"])assert(existsSync("out/"+path),path+" not exported");
assert(!html.includes('src="/moebius.html'),"Heavy visual must not be embedded in the default hero");
assert.equal(spec.depth.layers.$value,4,"Lightweight sculpture depth budget");
console.log("MarTwin brand checks passed: assets, palette, motion and depth tokens.");
