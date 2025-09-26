const fs = require("fs");
const path = require("path");
const { palette } = require("../src/colors");

function generateCSS() {
  let css = ":root {\n";

  Object.entries(palette).forEach(([colorName, shades]) => {
    Object.entries(shades).forEach(([shade, color]) => {
      css += `  --${colorName}-${shade}: ${color.hex};\n`;
    });
    css += "\n";
  });

  css += "}";

  fs.writeFileSync(path.join(__dirname, "../dist/colors.css"), css);
  console.log("CSS 파일이 생성되었습니다: dist/colors.css");
}

generateCSS();
