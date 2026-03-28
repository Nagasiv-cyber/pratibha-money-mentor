const fs = require('fs');

const pages = ['StitchDashboardLight.tsx', 'StitchPortfolio.tsx', 'StitchTax.tsx'];

for (const page of pages) {
    let path = `src/pages/${page}`;
    if(fs.existsSync(path)) {
        let content = fs.readFileSync(path, 'utf8');
        
        // 1. Remove Bottom Navbar entirely
        content = content.replace(/\{?\/\*\s*BottomNavBar\s*\*\/\s*\}?[\s\S]*?(?=<\/div>|\Z)/i, (match) => {
            // we remove until the end of the div or component, basically removing the bottom nav
            // wait, the regex might be tricky if it spans to the end of file.
            // let's do a specific replace instead
            return '';
        });
        // alternative targeted regex for the nav element at the bottom
        content = content.replace(/<nav className="fixed bottom-0[\s\S]*?<\/nav>/g, '');
        content = content.replace(/\{?\/\*\s*BottomNavBar\s*\*\/\s*\}?/g, '');
        content = content.replace(/\{?\/\*\s*Floating Action Button.*?\*\/\s*\}?[\s\S]*?<\/button>/gi, '');

        // 2. Unfix the Top Navbar to make it a generic page header
        content = content.replace(/className="fixed top-0[^"]*"/g, (match) => {
            // remove 'fixed top-0 w-full z-50'
            let newClass = match.replace('fixed', 'relative').replace('top-0', '').replace('z-50', 'z-10').replace('w-full', 'w-full rounded-2xl mb-8 mt-4');
            return newClass;
        });

        // 3. Remove the heavy top padding from mains
        content = content.replace(/pt-28/g, 'pt-4');
        content = content.replace(/pb-32/g, 'pb-8');
        
        // 4. Also remove the 'min-h-screen' from the root div to prevent scrolling issues since AppLayout has it
        content = content.replace(/min-h-screen/g, '');

        fs.writeFileSync(path, content, 'utf8');
    }
}

// 5. Update App.tsx to put Stitch pages inside AppLayout
let appPath = 'src/App.tsx';
let appStr = fs.readFileSync(appPath, 'utf8');
if(appStr.includes('<Route path="/stitch/portfolio" element={<StitchPortfolio />} />')) {
    // cut the routes
    const routesToMove = `
        <Route path="/stitch/portfolio" element={<StitchPortfolio />} />
        <Route path="/stitch/tax" element={<StitchTax />} />
        <Route path="/stitch/dashboard-light" element={<StitchDashboardLight />} />`;
    
    appStr = appStr.replace(/<Route path="\/stitch\/[a-z-]+" element=\{<Stitch[a-zA-Z]+ \/>\} \/>\s*/g, '');
    
    // insert them inside AppLayout
    appStr = appStr.replace('<Route element={<AppLayout />}>', `<Route element={<AppLayout />}>\n${routesToMove}`);
    
    fs.writeFileSync(appPath, appStr, 'utf8');
}

console.log("Desktop UI Patches Applied");
