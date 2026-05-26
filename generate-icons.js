const { Resvg } = require('@resvg/resvg-js');
const fs = require('fs');
const path = require('path');

const svgPath = path.join(__dirname, 'frontend', 'icons', 'icon.svg');
const outDir = path.join(__dirname, 'frontend', 'icons');
const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

const svgStr = fs.readFileSync(svgPath, 'utf8');

for (const size of sizes) {
  const resvg = new Resvg(svgStr, { fitTo: { mode: 'width', value: size } });
  const pngBuffer = resvg.render().asPng();
  const outFile = path.join(outDir, `icon-${size}.png`);
  fs.writeFileSync(outFile, pngBuffer);
  console.log(`✅ icon-${size}.png`);
}
console.log('🎉 All icons generated in frontend/icons/');
