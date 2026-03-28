import React from 'react';
import { Link } from 'react-router-dom';

const StitchDashboardLight = () => {
  return (
    <div className={`stitch-generated  bg-[#f4f6ff] font-body text-[#242f41] selection:bg-[#34b5fa] selection:text-[#003047]`}>
      <style>{`
        .glass-panel { backdrop-filter: blur(20px); background: rgba(25, 37, 64, 0.6); }
        .glassmorphism { backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }
      `}</style>
      
{/*  TopAppBar  */}
<nav className="relative  w-full z-10 bg-transparent rounded-2xl bg-white/80 backdrop-blur-xl shadow-[0px_24px_48px_rgba(36,47,65,0.06)]">
<div className="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
<div className="flex items-center gap-3">
<Link to="/" className="mr-2 text-slate-500 hover:text-slate-800 flex items-center justify-center p-2 rounded-full hover:bg-slate-200 transition-colors"><span className="material-symbols-outlined">arrow_back</span></Link>
<div className="w-10 h-10 rounded-full overflow-hidden bg-[#d5e3ff]">
<img alt="User Profile" className="w-full h-full object-cover" data-alt="professional headshot of a young man with a friendly expression in a clean studio setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCU24vOuH1er8K5u52SKeAPk30bzgbHyjLsAvAdzRlsJprzK8uzKrjDvWTOyT0gNwHIiwUAzukv6m8R9aGXmkaR82gKBZTfMED-AJ_OCwRWUWpDTgued9DBHKttAJsSRi108wqEGjH6mixWgx5T6BvaPQqdfd9MwyNbBGpPv7ydnwJ77ARocP4e5g6d5IKUB6hZHIO3jS2FNU2EoB5MWBbvhGjBcGI6Aopbshr9X93VJiTtzBy07kNU2bnUs_hB2KojjYHTRPxCwS-T"/>
</div>
<span className="font-headline font-black text-xl text-slate-900 tracking-tighter">Lumina AI</span>
</div>
<div className="flex items-center gap-4">
<button className="material-symbols-outlined text-slate-500 hover:opacity-80 transition-opacity active:scale-95">notifications</button>
</div>
</div>
</nav>
<main className="pt-24 pb-8 px-6 max-w-7xl mx-auto space-y-12">
{/*  Hero Section: Health Score & AI Mentor Insight  */}
<section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
<div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
<div className="relative w-64 h-64 flex items-center justify-center">
{/*  Progress Ring  */}
<svg className="w-full h-full transform -rotate-90">
<circle className="text-[#d5e3ff]/40" cx="128" cy="128" fill="transparent" r="110" stroke="currentColor" strokeWidth="18"></circle>
<circle cx="128" cy="128" fill="transparent" r="110" stroke="url(#healthGradient)" strokeDasharray="691" strokeDashoffset="103" strokeLinecap="round" strokeWidth="18"></circle>
<defs>
<lineargradient id="healthGradient" x1="0%" x2="100%" y1="0%" y2="0%">
<stop offset="0%" style={{stopColor: '#34B5FA'}}></stop>
<stop offset="100%" style={{stopColor: '#00628C'}}></stop>
</lineargradient>
</defs>
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center">
<span className="font-headline font-extrabold text-6xl text-slate-900 tracking-tight">85</span>
<span className="font-label text-sm uppercase tracking-widest text-slate-500 font-bold">Health Score</span>
</div>
</div>
</div>
<div className="md:col-span-7 space-y-6">
<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-600 font-semibold text-sm">
<span className="material-symbols-outlined text-sm" style={{fontVariationSettings: '"FILL" 1'}}>auto_awesome</span>
                    AI Mentor Insight
                </div>
<h1 className="font-headline font-bold text-4xl md:text-5xl text-slate-900 leading-tight">
                    Your financial pulse is <span className="text-[#00628c]">stronger</span> than 82% of peers.
                </h1>
<p className="text-[#515c70] text-lg max-w-xl">
                    We've identified 3 key optimizations that could increase your projected retirement wealth by $124k over the next decade.
                </p>
<div className="flex flex-wrap gap-4">
<button className="bg-gradient-to-r from-primary to-primary-container text-white px-8 py-4 rounded-full font-bold shadow-[0px_24px_48px_rgba(0,98,140,0.15)] active:scale-95 transition-transform">View Roadmap</button>
<button className="bg-[#ffffff] text-[#242f41] px-8 py-4 rounded-full font-bold shadow-[0px_24px_48px_rgba(36,47,65,0.06)] active:scale-95 transition-transform">Analysis History</button>
</div>
</div>
</section>
{/*  Financial Gap Cards: Asymmetric Bento Grid  */}
<section className="grid grid-cols-1 md:grid-cols-3 gap-6">
{/*  Emergency Fund  */}
<div className="bg-[#ffffff] p-8 rounded-xl shadow-[0px_24px_48px_rgba(36,47,65,0.04)] space-y-6 flex flex-col justify-between">
<div>
<div className="w-12 h-12 rounded-full bg-[#cdcdff]/30 flex items-center justify-center mb-4">
<span className="material-symbols-outlined text-[#4647d3]" style={{fontVariationSettings: '"FILL" 1'}}>security</span>
</div>
<h3 className="font-headline font-bold text-xl text-slate-900">Emergency Fund</h3>
<p className="text-[#515c70] text-sm mt-1">4.2 months covered</p>
</div>
<div className="space-y-3">
<div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
<span>Progress</span>
<span>70%</span>
</div>
<div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
<div className="h-full bg-gradient-to-r from-secondary to-secondary-container w-[70%]"></div>
</div>
</div>
</div>
{/*  Tax Deductions  */}
<div className="bg-[#ffffff] p-8 rounded-xl shadow-[0px_24px_48px_rgba(36,47,65,0.04)] space-y-6 flex flex-col justify-between">
<div>
<div className="w-12 h-12 rounded-full bg-[#ff9099]/30 flex items-center justify-center mb-4">
<span className="material-symbols-outlined text-[#b80438]" style={{fontVariationSettings: '"FILL" 1'}}>receipt_long</span>
</div>
<h3 className="font-headline font-bold text-xl text-slate-900">Tax Deductions</h3>
<p className="text-[#515c70] text-sm mt-1">$2,450 unclaimed</p>
</div>
<div className="space-y-3">
<div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
<span>Optimization</span>
<span>45%</span>
</div>
<div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
<div className="h-full bg-gradient-to-r from-tertiary to-tertiary-container w-[45%]"></div>
</div>
</div>
</div>
{/*  Investments  */}
<div className="bg-[#ffffff] p-8 rounded-xl shadow-[0px_24px_48px_rgba(36,47,65,0.04)] space-y-6 flex flex-col justify-between">
<div>
<div className="w-12 h-12 rounded-full bg-[#34b5fa]/30 flex items-center justify-center mb-4">
<span className="material-symbols-outlined text-[#00628c]" style={{fontVariationSettings: '"FILL" 1'}}>trending_up</span>
</div>
<h3 className="font-headline font-bold text-xl text-slate-900">Investments</h3>
<p className="text-[#515c70] text-sm mt-1">+12.4% Annual Yield</p>
</div>
<div className="space-y-3">
<div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
<span>Allocation</span>
<span>92%</span>
</div>
<div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
<div className="h-full bg-gradient-to-r from-primary to-primary-container w-[92%]"></div>
</div>
</div>
</div>
</section>
{/*  Optimize Now Section  */}
<section className="space-y-8">
<div className="flex justify-between items-end">
<div className="space-y-2">
<h2 className="font-headline font-bold text-3xl text-slate-900">Optimize Now</h2>
<p className="text-[#515c70]">Recommended actions based on your spending patterns.</p>
</div>
<button className="text-[#00628c] font-bold hover:underline">See All</button>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
{/*  Action 1  */}
<div className="bg-white p-6 rounded-xl shadow-[0px_24px_48px_rgba(36,47,65,0.03)] flex gap-6 items-center group">
<div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
<img alt="Savings" className="w-full h-full object-cover" data-alt="close up of gold coins stacked neatly on a white surface with soft light and minimalist background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBI-AL2f9XDAr8OkT44sMgwtZGfV-POTSS3hhG6_fLMEayAZhFkmxGctHeLdQXuD1r7wLzpK9gyQ4ETRjjHxNwz-bhy_mIDId8kvevdaKBZaZdxcA2I0DgRGVu59fVThqNPNfqCDgSb1R1PHz4l0i9swffh2so-T5MKAy8zFQmN_snTZ7SA0dtMDXW48i_i2I7613HPe8QpAITvPcukF5VEdla-KROm6pgxgWbH8-K7I71W2Ozmhezw-bVUNRWEF-Qh35ofaVehojX"/>
</div>
<div className="flex-grow space-y-2">
<h4 className="font-headline font-bold text-xl text-slate-900">Rebalance Portfolio</h4>
<p className="text-sm text-[#515c70]">Shift 5% from large-cap to emerging tech for higher growth.</p>
<button className="mt-2 px-6 py-3 rounded-full bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold text-sm shadow-lg shadow-orange-200 active:scale-95 transition-transform">Execute Rebalance</button>
</div>
</div>
{/*  Action 2  */}
<div className="bg-white p-6 rounded-xl shadow-[0px_24px_48px_rgba(36,47,65,0.03)] flex gap-6 items-center group">
<div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
<img alt="Planning" className="w-full h-full object-cover" data-alt="neatly organized workspace with a calculator, pen and financial documents on a clean white desk" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiXbXNZ57Ftgs3-4kc5WJKBaWxPE770312DM2RILSsyJXGXJkd9dQ9y_jLRcNFaNPUFwO9F0jaLWeik01nX_Z3cYiBSUOc37N8TKLq8w2meVNzOUfk1iN51EaH_KnnvlaK2Qmd9LNuhyQp5w0_81lNmTMidFWpSxjgm7BVytiYcD73BxYbwy1ZiCaB1nhMcU9eTj2Qo7a8uX_kdyfFiD2vb8utAUUN85ATcJZe_h14LMMLrNjzOR4rvr0GY1c0LON3ACGx8IwAu_NA"/>
</div>
<div className="flex-grow space-y-2">
<h4 className="font-headline font-bold text-xl text-slate-900">Refinance Auto Loan</h4>
<p className="text-sm text-[#515c70]">Your current credit score qualifies you for a 2.1% lower APR.</p>
<button className="mt-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-bold text-sm shadow-lg shadow-blue-200 active:scale-95 transition-transform">Apply Instantly</button>
</div>
</div>
</div>
</section>
{/*  Insights Bento Section  */}
<section className="grid grid-cols-1 md:grid-cols-4 gap-6">
<div className="md:col-span-2 bg-[#ecf1ff] p-8 rounded-xl flex flex-col justify-between">
<h3 className="font-headline font-bold text-2xl text-slate-900 mb-4">Cashflow Trajectory</h3>
<div className="flex-grow flex items-end gap-2 h-32">
<div className="w-full bg-[#00628c]/20 rounded-t-lg h-[40%]"></div>
<div className="w-full bg-[#00628c]/20 rounded-t-lg h-[65%]"></div>
<div className="w-full bg-[#00628c]/20 rounded-t-lg h-[55%]"></div>
<div className="w-full bg-[#00628c]/20 rounded-t-lg h-[80%]"></div>
<div className="w-full bg-[#00628c]/20 rounded-t-lg h-[70%]"></div>
<div className="w-full bg-[#00628c] rounded-t-lg h-[95%]"></div>
</div>
<div className="mt-6 flex justify-between items-center">
<span className="text-slate-500 font-medium">Predictive projection</span>
<span className="text-[#00628c] font-bold text-xl">+$3,400</span>
</div>
</div>
<div className="bg-[#00628c] text-white p-8 rounded-xl flex flex-col justify-between">
<span className="material-symbols-outlined text-4xl" style={{fontVariationSettings: '"FILL" 1'}}>psychology</span>
<div>
<p className="text-[#34b5fa] font-bold text-sm uppercase tracking-widest mb-1">Behavioral Tip</p>
<h4 className="font-headline font-bold text-xl leading-snug">Avoid 'Subscription Creep' by auditing recurring costs today.</h4>
</div>
</div>
<div className="bg-[#cdddfe] p-8 rounded-xl flex flex-col justify-between">
<div className="flex justify-between items-start">
<span className="material-symbols-outlined text-[#242f41]" style={{fontVariationSettings: '"FILL" 1'}}>bolt</span>
<span className="text-[#242f41] font-bold">Live</span>
</div>
<div className="space-y-1">
<h4 className="font-headline font-bold text-xl text-[#242f41]">Market Pulse</h4>
<p className="text-[#515c70] text-sm">S&amp;P 500 up 0.8% since market open.</p>
</div>
</div>
</section>
</main>
    </div>
  );
};

export default StitchDashboardLight;