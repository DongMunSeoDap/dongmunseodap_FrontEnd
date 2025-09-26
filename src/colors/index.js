export { default as lime } from "./lime.js";
export { default as green } from "./green.js";
export { default as neutral } from "./neutral.js";

// 전체 팔레트 객체
export const palette = {
  lime: require("./lime.js").default,
  green: require("./green.js").default,
  neutral: require("./neutral.js").default,
};
