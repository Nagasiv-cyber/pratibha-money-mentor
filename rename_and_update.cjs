const fs = require('fs');
const path = require('path');

// 1. Rename globally to "Prathiba"
function replaceGlobally(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceGlobally(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts') || fullPath.endsWith('.html')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let originalContent = content;
      content = content.replace(/Money Mentor/g, 'Prathiba');
      content = content.replace(/Pratibha/g, 'Prathiba');
      content = content.replace(/ai-money-mentor/g, 'Prathiba');
      
      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, 'utf8');
      }
    }
  }
}

replaceGlobally('src');
replaceGlobally('.'); // to hit index.html etc. (will hit src again but harmless)

// 2. Add Indian Currency images to StitchDashboardLight.tsx
const lightDashPath = 'src/pages/StitchDashboardLight.tsx';
if (fs.existsSync(lightDashPath)) {
  let content = fs.readFileSync(lightDashPath, 'utf8');
  // Replace the gold coins with rupees
  content = content.replace(
    /src="https:\/\/lh3.googleusercontent.com\/aida-public\/AB6AXuBBI-AL2f9XDAr8OkT44sMgwtZGfV-POTSS3hhG6_fLMEayAZhFkmxGctHeLdQXuD1r7wLzpK9gyQ4ETRjjHxNwz-bhy_mIDId8kvevdaKBZaZdxcA2I0DgRGVu59fVThqNPNfqCDgSb1R1PHz4l0i9swffh2so-T5MKAy8zFQmN_snTZ7SA0dtMDXW48i_i2I7613HPe8QpAITvPcukF5VEdla-KROm6pgxgWbH8-K7I71W2Ozmhezw-bVUNRWEF-Qh35ofaVehojX"/g,
    'src="https://images.unsplash.com/photo-1580514681615-5655a12eb138?auto=format&fit=crop&w=400&q=80"'
  );
  // Replace the calculator with more Indian finance/currency
  content = content.replace(
    /src="https:\/\/lh3.googleusercontent.com\/aida-public\/AB6AXuDiXbXNZ57Ftgs3-4kc5WJKBaWxPE770312DM2RILSsyJXGXJkd9dQ9y_jLRcNFaNPUFwO9F0jaLWeik01nX_Z3cYiBSUOc37N8TKLq8w2meVNzOUfk1iN51EaH_KnnvlaK2Qmd9LNuhyQp5w0_81lNmTMidFWpSxjgm7BVytiYcD73BxYbwy1ZiCaB1nhMcU9eTj2Qo7a8uX_kdyfFiD2vb8utAUUN85ATcJZe_h14LMMLrNjzOR4rvr0GY1c0LON3ACGx8IwAu_NA"/g,
    'src="https://images.unsplash.com/photo-1522852277083-d2a9346f9035?auto=format&fit=crop&w=400&q=80"'
  );
  fs.writeFileSync(lightDashPath, content, 'utf8');
}

// 3. Add RBI/Currency banner to the empty space at the bottom of Dashboard.tsx
const dashboardPath = 'src/pages/Dashboard.tsx';
if (fs.existsSync(dashboardPath)) {
  let content = fs.readFileSync(dashboardPath, 'utf8');
  
  const bannerHTML = `
      {/* RBI / Currency Footer graphic to fill white space */}
      <div className="w-full mt-12 rounded-2xl overflow-hidden shadow-2xl relative h-48 md:h-64 group mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/20 z-10" />
        <img src="https://images.unsplash.com/photo-1580514681615-5655a12eb138?auto=format&fit=crop&w=1200&q=80" alt="Indian Currency and RBI Trust" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute bottom-8 left-8 z-20">
          <h3 className="text-white text-2xl md:text-3xl font-bold tracking-tight">Secured by Best Practices</h3>
          <p className="text-white/90 mt-2 text-sm md:text-base max-w-md">Aligning your financial trajectory with Reserve Bank of India (RBI) guidelines and sovereign wealth strategies.</p>
        </div>
      </div>
  `;
  
  // Inject before the final disclaimer/footer
  if (!content.includes('Secured by Best Practices')) {
      content = content.replace(
        '<p className="mt-16 text-center text-sm text-text-muted">',
        bannerHTML + '\n      <p className="mt-8 text-center text-sm text-text-muted">'
      );
      fs.writeFileSync(dashboardPath, content, 'utf8');
  }
}

console.log("Renamed to Prathiba and added RBI/Currency images to the spaces");
