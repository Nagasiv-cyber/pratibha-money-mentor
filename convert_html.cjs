const fs = require('fs');
const path = require('path');

function convertToJsx(html) {
    let jsx = html.replace(/class="/g, 'className="');
    jsx = jsx.replace(/xmlns:xlink/g, 'xmlnsXlink');
    jsx = jsx.replace(/xlink:href/g, 'xlinkHref');
    jsx = jsx.replace(/stroke-width/g, 'strokeWidth');
    jsx = jsx.replace(/stroke-dasharray/g, 'strokeDasharray');
    jsx = jsx.replace(/stroke-dashoffset/g, 'strokeDashoffset');
    jsx = jsx.replace(/stroke-linecap/g, 'strokeLinecap');
    jsx = jsx.replace(/viewbox="/gi, 'viewBox="');
    jsx = jsx.replace(/fill-rule/g, 'fillRule');
    jsx = jsx.replace(/clip-rule/g, 'clipRule');
    jsx = jsx.replace(/stop-color/g, 'stopColor');
    jsx = jsx.replace(/for="/g, 'htmlFor="');
    
    // Self close tags
    jsx = jsx.replace(/<(img|input|br|hr)([^>]*?)(?<!\/)>/ig, '<$1$2/>');
    
    // Comments
    jsx = jsx.replace(/<!--(.*?)-->/gs, '{/* $1 */}');
    
    // Style conversion
    jsx = jsx.replace(/style="([^"]*)"/g, (match, styleStr) => {
        const props = styleStr.split(';');
        const jsxProps = [];
        for (let prop of props) {
            if (!prop.includes(':')) continue;
            let [k, v] = prop.split(/:(.+)/);
            k = k.trim();
            if (!v) continue;
            v = v.trim().replace(/'/g, '"');
            k = k.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
            jsxProps.push(`${k}: '${v}'`);
        }
        return `style={{${jsxProps.join(', ')}}}`;
    });
    
    return jsx;
}

const filepath = process.argv[2];
const compName = process.argv[3];
const isLight = process.argv.length > 4 && process.argv[4] === "light";

let html = fs.readFileSync(filepath, 'utf-8');

const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
let content = bodyMatch ? bodyMatch[1] : html;
const bodyTagMatch = html.match(/<body([^>]*)>/i);
let wrapperClass = "";
if (bodyTagMatch) {
    const classMatch = bodyTagMatch[1].match(/class="([^"]+)"/);
    if (classMatch) wrapperClass = classMatch[1];
}

const jsxContent = convertToJsx(content);

const out = `import React from 'react';\n\nconst ${compName} = () => {\n  return (\n    <div className={\`stitch-generated min-h-screen ${wrapperClass}\`}>\n      <style>{\`\n        .glass-panel { backdrop-filter: blur(20px); background: rgba(25, 37, 64, 0.6); }\n        .glassmorphism { backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }\n      \`}</style>\n      ${jsxContent}\n    </div>\n  );\n};\n\nexport default ${compName};`;

fs.writeFileSync(`src/pages/${compName}.tsx`, out, 'utf-8');
console.log(`Created ${compName}.tsx`);
