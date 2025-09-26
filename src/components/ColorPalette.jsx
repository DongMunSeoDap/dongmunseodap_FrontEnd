import React from "react";
import ColorCard from "./ColorCard";
import { palette } from "../colors";

const ColorPalette = ({ colorName = "lime" }) => {
  const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];

  return (
    <div className="color-palette">
      <h2>{colorName.charAt(0).toUpperCase() + colorName.slice(1)} Palette</h2>
      <div className="palette-grid">
        {shades.map((shade) => (
          <ColorCard
            key={shade}
            colorName={colorName}
            shade={shade}
            showDetails={true}
          />
        ))}
      </div>
    </div>
  );
};

export default ColorPalette;
