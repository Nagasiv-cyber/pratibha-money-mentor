const fs = require('fs');

// Read portfolio HTML to extract dark colors
const html = fs.readFileSync('stitch_downloads/portfolio.html', 'utf-8');
const configMatch = html.match(/tailwind\.config\s*=\s*({[\s\S]+?});/);
let darkColorsStr = '';
if (configMatch) {
  const configObjString = configMatch[1];
  const colorsMatch = configObjString.match(/colors:\s*({[\s\S]+?}),\n/);
  if (colorsMatch) {
    darkColorsStr = colorsMatch[1];
  }
}

// Convert JSON-like string object to JSON string roughly
let colorsObj = {};
try {
  // eval can be used since this is a local script doing static analysis
  colorsObj = eval('(' + darkColorsStr + ')');
} catch (e) {
  console.error("Eval failed", e);
}

// Read tailwind.config.js
let tailwindConfig = fs.readFileSync('tailwind.config.js', 'utf-8');
const oldExtendColorsMatch = tailwindConfig.match(/extend:\s*{\s*(colors:\s*{[\s\S]+?}(?=,?\s*[\n\r]*\s*}))/);

if (oldExtendColorsMatch && Object.keys(colorsObj).length > 0) {
  // Merge colors
  const existingColorsString = oldExtendColorsMatch[1];
  let customColorsStr = 'colors: {\n';
  
  // append existing stuff... Actually it's easier to just inject the new colors into the existing object.
  // The existing object is: colors: { ... }
  // Let's just append keys to the start.
  
  const extractedPairs = [];
  for (const [key, value] of Object.entries(colorsObj)) {
    extractedPairs.push(`        "${key}": "${value}"`);
  }
  
  const injectString = extractedPairs.join(',\n') + ',\n';
  
  const replacedColors = existingColorsString.replace(/colors:\s*{/, 'colors: {\n' + injectString);
  tailwindConfig = tailwindConfig.replace(existingColorsString, replacedColors);
  
  fs.writeFileSync('tailwind.config.js', tailwindConfig, 'utf-8');
  console.log("Updated tailwind.config.js with stitch colors");
} else {
  console.log("Could not find colors section in config or html.");
}
