import tokens from "./tokens.json";
const motion=tokens.motion;
const depth=tokens.depth;
export const sculpture={
  rest:{pitch:depth.pitch.$value,yaw:depth.yaw.$value},
  twist:depth.twist.$value,
  loopMs:motion.infinite.$value.value,
  layers:depth.layers.$value,
  layerStep:depth.layerStep.$value.value,
  dragSensitivity:depth.dragSensitivity.$value,
};
export const reveal={
  offset:motion.revealOffset.$value.value,
  duration:motion.reveal.$value.value/1000,
  ease:motion.ease.$value as [number,number,number,number],
};
