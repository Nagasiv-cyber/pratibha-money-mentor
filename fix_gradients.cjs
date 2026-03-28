const fs = require('fs');

// 1. Rename App
const topNavPath = 'src/components/ui/TopNav.tsx';
if (fs.existsSync(topNavPath)) {
  let content = fs.readFileSync(topNavPath, 'utf8');
  content = content.replace(/>Money Mentor</g, '>Pratibha<');
  content = content.replace(/"Money Mentor"/g, '"Pratibha"');
  fs.writeFileSync(topNavPath, content, 'utf8');
}

// 2. Fix Custom Gradient Classes
const filesToFix = [
  'src/pages/Dashboard.tsx',
  'src/pages/FirePlanner.tsx',
  'src/pages/TaxWizard.tsx',
  'src/pages/CouplesMoney.tsx',
  'src/components/ui/Button.tsx'
];

const customGradients = ['hero', 'fire', 'gold', 'magenta', 'teal', 'purple', 'success', 'pink-gold'];

for (const file of filesToFix) {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    
    for (const grad of customGradients) {
      const regex = new RegExp(`bg-gradient-${grad}`, 'g');
      content = content.replace(regex, `bg-${grad}`);
    }
    
    fs.writeFileSync(file, content, 'utf8');
  }
}

console.log("Renaming and Gradient Fixes Applied!");
