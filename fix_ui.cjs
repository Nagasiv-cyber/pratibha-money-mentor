const fs = require('fs');

const lightColors = {
  "primary-dim": "#00557b",
  "secondary-fixed": "#cdcdff",
  "on-tertiary-fixed": "#39000b",
  "tertiary-dim": "#a20030",
  "secondary-dim": "#3939c7",
  "surface-container-low": "#ecf1ff",
  "tertiary": "#b80438",
  "on-tertiary-container": "#68001b",
  "inverse-primary": "#34b5fa",
  "tertiary-container": "#ff9099",
  "secondary-container": "#cdcdff",
  "on-tertiary-fixed-variant": "#780021",
  "inverse-surface": "#040e1f",
  "surface-bright": "#f4f6ff",
  "on-error-container": "#570008",
  "on-background": "#242f41",
  "primary-container": "#34b5fa",
  "on-secondary-container": "#2f2ebf",
  "tertiary-fixed-dim": "#ff7986",
  "secondary": "#4647d3",
  "background": "#f4f6ff",
  "on-error": "#ffefee",
  "outline-variant": "#a2adc4",
  "outline": "#6c778c",
  "on-primary-container": "#003047",
  "error-container": "#fb5151",
  "on-primary": "#e9f4ff",
  "surface-container-highest": "#cdddfe",
  "primary-fixed": "#34b5fa",
  "tertiary-fixed": "#ff9099",
  "on-primary-fixed-variant": "#003954",
  "on-secondary-fixed-variant": "#3a3ac8",
  "on-surface-variant": "#515c70",
  "error-dim": "#9f0519",
  "surface-container-high": "#d5e3ff",
  "on-primary-fixed": "#00121e",
  "error": "#b31b25",
  "surface-dim": "#c3d5f8",
  "surface-container": "#dee8ff",
  "on-secondary": "#f4f1ff",
  "primary": "#00628c",
  "on-surface": "#242f41",
  "primary-fixed-dim": "#17a8ec",
  "on-tertiary": "#ffefef",
  "inverse-on-surface": "#929db4",
  "surface": "#f4f6ff",
  "on-secondary-fixed": "#160bae",
  "surface-tint": "#00628c",
  "surface-variant": "#cdddfe",
  "secondary-fixed-dim": "#bdbeff",
  "surface-container-lowest": "#ffffff"
};

// 1. Fix Light Dashboard Colors
let lightPath = 'src/pages/StitchDashboardLight.tsx';
if (fs.existsSync(lightPath)) {
  let lightContent = fs.readFileSync(lightPath, 'utf8');
  for (const [key, hex] of Object.entries(lightColors)) {
    // replace tailwind prefix classes explicitly
    const regexBg = new RegExp(`bg-${key}(?![a-zA-Z0-9_-])`, 'g');
    lightContent = lightContent.replace(regexBg, `bg-[${hex}]`);
    
    const regexText = new RegExp(`text-${key}(?![a-zA-Z0-9_-])`, 'g');
    lightContent = lightContent.replace(regexText, `text-[${hex}]`);
    
    const regexBorder = new RegExp(`border-${key}(?![a-zA-Z0-9_-])`, 'g');
    lightContent = lightContent.replace(regexBorder, `border-[${hex}]`);
  }
  // Make sure to add Link import
  if(!lightContent.includes("import { Link }")) {
      lightContent = lightContent.replace("import React from 'react';", "import React from 'react';\nimport { Link } from 'react-router-dom';");
  }
  
  // Inject back button in header
  lightContent = lightContent.replace('<div className="flex items-center gap-3">', `<div className="flex items-center gap-3">\n<Link to="/" className="mr-2 text-slate-500 hover:text-slate-800"><span className="material-symbols-outlined">arrow_back</span></Link>`);
  fs.writeFileSync(lightPath, lightContent, 'utf8');
}

// 2. Fix Links in Dark Theme Pages (Portfolio, Tax)
const pages = ['StitchPortfolio.tsx', 'StitchTax.tsx'];
for (const page of pages) {
  let p = `src/pages/${page}`;
  if (fs.existsSync(p)) {
    let content = fs.readFileSync(p, 'utf8');
    
    if(!content.includes("import { Link }")) {
      content = content.replace("import React from 'react';", "import React from 'react';\nimport { Link } from 'react-router-dom';");
    }

    // Replace the specific top bar with a back button
    content = content.replace('<div className="flex items-center gap-4">', `<div className="flex items-center gap-4">\n<Link to="/" className="mr-2 text-white/70 hover:text-white transition-colors bg-white/10 p-2 rounded-full flex"><span className="material-symbols-outlined text-lg">arrow_back</span></Link>`);
    
    // Bottom nav replacements (rough regex to transform buttons to links pointing to app routes)
    // We map Invest -> /fire, Analyze -> /stitch/tax, Save -> /
    content = content.replace(/<button[^>]*>([\s\S]*?)<\/button>/ig, (match, inner) => {
        if(inner.includes("Invest") || inner.includes("trending_up")) {
            return `<Link to="/fire" className="contents"><button className={"flex flex-col items-center justify-center transition-all duration-300 active:scale-90 opacity-60 hover:opacity-100"}>${inner}</button></Link>`;
        }
        if(inner.includes("Track") || inner.includes("insights")) {
            return `<Link to="/stitch/portfolio" className="contents"><button className={"flex flex-col items-center justify-center transition-all duration-300 active:scale-90"}>${inner}</button></Link>`;
        }
        if(inner.includes("Analyze") || inner.includes("analytics")) {
            return `<Link to="/stitch/tax" className="contents"><button className={"flex flex-col items-center justify-center transition-all duration-300 active:scale-90 opacity-60 hover:opacity-100"}>${inner}</button></Link>`;
        }
        if(inner.includes("Save") || inner.includes("wallet")) {
            return `<Link to="/" className="contents"><button className={"flex flex-col items-center justify-center transition-all duration-300 active:scale-90 opacity-60 hover:opacity-100"}>${inner}</button></Link>`;
        }
        return match; // return original button if no match e.g FAB
    });
    
    // Also replace `<a ` with `<Link to="/" ` in the Tax nav
    content = content.replace(/<a ([^>]*)href="#"([^>]*)>/g, '<Link to="/" $1$2>');
    content = content.replace(/<\/a>/g, '</Link>');

    fs.writeFileSync(p, content, 'utf8');
  }
}
console.log("UI Patches Applied!");
