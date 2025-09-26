import React from "react";
import { palette } from "../colors";

const ColorCard = ({ colorName, shade, showDetails = false }) => {
  const color = palette[colorName][shade];

  return (
    <div className="color-card">
      <div className="color-swatch" style={{ backgroundColor: color.hex }} />
      <div className="color-info">
        <h3>
          {colorName}-{shade}
        </h3>
        <p>{color.hex}</p>
        {showDetails && (
          <div className="color-details">
            <p>
              RGB: {color.rgb.r}, {color.rgb.g}, {color.rgb.b}
            </p>
            <p>
              HSL: {color.hsl.h}°, {color.hsl.s}%, {color.hsl.l}%
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ColorCard;
