const fs = require("fs");
const path = require("path");
const { palette } = require("../src/colors");

fs.writeFileSync(
  path.join(__dirname, "../dist/colors.json"),
  JSON.stringify(palette, null, 2)
);

console.log("JSON 파일이 생성되었습니다: dist/colors.json");
