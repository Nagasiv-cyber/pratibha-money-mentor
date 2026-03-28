const fs = require('fs');

const lightColors = {
  "primary-dim": "#00557b",  "secondary-fixed": "#cdcdff",  "on-tertiary-fixed": "#39000b",
  "tertiary-dim": "#a20030",  "secondary-dim": "#3939c7",  "surface-container-low": "#ecf1ff",
  "tertiary": "#b80438",  "on-tertiary-container": "#68001b",  "inverse-primary": "#34b5fa",
  "tertiary-container": "#ff9099",  "secondary-container": "#cdcdff",  "on-tertiary-fixed-variant": "#780021",
  "inverse-surface": "#040e1f",  "surface-bright": "#f4f6ff",  "on-error-container": "#570008",
  "on-background": "#242f41",  "primary-container": "#34b5fa",  "on-secondary-container": "#2f2ebf",
  "tertiary-fixed-dim": "#ff7986",  "secondary": "#4647d3",  "background": "#f4f6ff",
  "on-error": "#ffefee",  "outline-variant": "#a2adc4",  "outline": "#6c778c",
  "on-primary-container": "#003047",  "error-container": "#fb5151",  "on-primary": "#e9f4ff",
  "surface-container-highest": "#cdddfe",  "primary-fixed": "#34b5fa",  "tertiary-fixed": "#ff9099",
  "on-primary-fixed-variant": "#003954",  "on-secondary-fixed-variant": "#3a3ac8",  "on-surface-variant": "#515c70",
  "error-dim": "#9f0519",  "surface-container-high": "#d5e3ff",  "on-primary-fixed": "#00121e",
  "error": "#b31b25",  "surface-dim": "#c3d5f8",  "surface-container": "#dee8ff",
  "on-secondary": "#f4f1ff",  "primary": "#00628c",  "on-surface": "#242f41",
  "primary-fixed-dim": "#17a8ec",  "on-tertiary": "#ffefef",  "inverse-on-surface": "#929db4",
  "surface": "#f4f6ff",  "on-secondary-fixed": "#160bae",  "surface-tint": "#00628c",
  "surface-variant": "#cdddfe",  "secondary-fixed-dim": "#bdbeff",  "surface-container-lowest": "#ffffff"
};

const pages = ['StitchDashboardLight.tsx', 'StitchPortfolio.tsx', 'StitchTax.tsx'];

for (const page of pages) {
  let path = `src/pages/${page}`;
  if (!fs.existsSync(path)) continue;
  
  let content = fs.readFileSync(path, 'utf8');
  
  // Add Link
  if (!content.includes("import { Link }")) {
      content = content.replace("import React from 'react';", "import React from 'react';\nimport { Link } from 'react-router-dom';");
  }

  // Remove BottomNavBar region
  let lines = content.split('\n');
  let newLines = [];
  let inBottomNav = false;

  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes("BottomNavBar")) {
      inBottomNav = true;
      continue;
    }
    // Check if we hit the Floating Action Button, drop it too
    if (lines[i].includes("Floating Action Button")) {
      inBottomNav = true; 
      continue;
    }
    if (inBottomNav) {
      if (lines[i].trim() === "</div>" && i > lines.length - 10) { 
        // Reached the closing bracket of the component
        inBottomNav = false;
        newLines.push("    </div>");
      }
      continue;
    }
    newLines.push(lines[i]);
  }
  
  content = newLines.join('\n');

  // Fix TopNavBar header
  content = content.replace(/className="fixed top-0[^"]*"/g, (match) => {
      let r = match.replace('fixed', 'relative').replace('top-0', '');
      r = r.replace('z-50', 'z-10 bg-transparent rounded-2xl');
      return r;
  });

  // Inject Back Button in Top AppBar
  if (page === 'StitchDashboardLight.tsx') {
    content = content.replace('<div className="flex items-center gap-3">', `<div className="flex items-center gap-3">\n<Link to="/" className="mr-2 text-slate-500 hover:text-slate-800 flex items-center justify-center p-2 rounded-full hover:bg-slate-200 transition-colors"><span className="material-symbols-outlined">arrow_back</span></Link>`);
    
    // Apply Light Theme Colors
    for (const [key, hex] of Object.entries(lightColors)) {
      content = content.replace(new RegExp(`bg-${key}(?![a-zA-Z0-9_-])`, 'g'), `bg-[${hex}]`);
      content = content.replace(new RegExp(`text-${key}(?![a-zA-Z0-9_-])`, 'g'), `text-[${hex}]`);
      content = content.replace(new RegExp(`border-${key}(?![a-zA-Z0-9_-])`, 'g'), `border-[${hex}]`);
    }
  } else {
    content = content.replace('<div className="flex items-center gap-4">', `<div className="flex items-center gap-4">\n<Link to="/" className="mr-2 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 p-2 rounded-full flex"><span className="material-symbols-outlined text-lg">arrow_back</span></Link>`);
  }
  
  // Pad adjustments
  content = content.replace(/pt-28/g, 'pt-4');
  content = content.replace(/pb-32/g, 'pb-8');
  content = content.replace(/min-h-screen/g, ''); // Handled by AppLayout
  
  fs.writeFileSync(path, content, 'utf8');
}

console.log("Clean UI Patches Applied!");
