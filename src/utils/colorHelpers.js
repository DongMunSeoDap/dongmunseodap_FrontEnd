import { palette } from "../colors";

export const getColor = (colorName, shade) => {
  return palette[colorName]?.[shade] || null;
};

export const getColorHex = (colorName, shade) => {
  return palette[colorName]?.[shade]?.hex || "#000000";
};

export const getAllShades = (colorName) => {
  return palette[colorName] || {};
};

export const convertToRgbaString = (colorName, shade, alpha = 1) => {
  const color = getColor(colorName, shade);
  if (!color) return "rgba(0,0,0,1)";

  const { r, g, b } = color.rgb;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};
