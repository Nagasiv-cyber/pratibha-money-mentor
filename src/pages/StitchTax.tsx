import React from 'react';
import { Link } from 'react-router-dom';

const StitchTax = () => {
  return (
    <div className={`stitch-generated  bg-background text-on-surface font-body selection:bg-secondary selection:text-on-secondary`}>
      <style>{`
        .glass-panel { backdrop-filter: blur(20px); background: rgba(25, 37, 64, 0.6); }
        .glassmorphism { backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }
      `}</style>
      
{/*  TopAppBar  */}
<header className="relative  w-full z-10 bg-transparent rounded-2xl bg-[#060e20] glassmorphism backdrop-blur-xl bg-opacity-60 shadow-[0_48px_48px_-12px_rgba(255,141,135,0.06)] flex justify-between items-center px-6 py-4 w-full">
<div className="flex items-center gap-4">
<Link to="/" className="mr-2 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 p-2 rounded-full flex"><span className="material-symbols-outlined text-lg">arrow_back</span></Link>
<div className="w-10 h-10 rounded-full bg-surface-bright flex items-center justify-center overflow-hidden active:scale-95 duration-200">
<img alt="User profile photo" className="w-full h-full object-cover" data-alt="professional headshot of a young investor with soft studio lighting and a clean dark background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDInxMr187M0B4iwuPQw0Y_uC7tNJIEbLM9ymb5BG6qIuvj8TrH0NwMDUL1zdWSXesxVfjQ_sFm0tKNvlQ2eNzw46iGMuH-yDqFi-YNZd_kgg5QiGjwVSwiwEWIUsRAte3IOkiLau_m23HfDsQJ2auN-dWdmCBJCZwa23gNsosYo-7K5PzRaaN2E-HIpq9uXe0Dg7WoUqXe6SxKTbFYAs-FU9r99ibAd-9It09-xMidtqUJMjHbExCvCZfzBb14VkmROBDn_qCOlxot"/>
</div>
<h1 className="text-xl font-bold bg-gradient-to-r from-[#ff8d87] to-[#5af8fb] bg-clip-text text-transparent">Tax Savings</h1>
</div>
<div className="flex items-center gap-6">
<nav className="hidden md:flex gap-8">
<a className="text-[#5af8fb] font-bold text-sm tracking-wide uppercase" href="#">Track</a>
<a className="text-[#a3aac4] hover:bg-[#1f2b49] transition-colors duration-300 px-3 py-1 rounded-full text-sm tracking-wide uppercase" href="#">Invest</a>
<a className="text-[#a3aac4] hover:bg-[#1f2b49] transition-colors duration-300 px-3 py-1 rounded-full text-sm tracking-wide uppercase" href="#">Analyze</a>
</nav>
<button className="text-[#ff8d87] active:scale-95 duration-200">
<span className="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
</div>
</header>
<main className="pt-4 pb-8 px-6 max-w-7xl mx-auto">
{/*  Hero Section: Savings Reveal  */}
<section className="mb-16">
<p className="text-secondary font-bold tracking-[0.2em] uppercase text-xs mb-4">AI Mentor Prediction</p>
<div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
<div className="max-w-2xl">
<h2 className="text-on-surface text-6xl md:text-8xl font-black tracking-tighter leading-none mb-4">
                        ₹95,000
                    </h2>
<h3 className="text-3xl md:text-4xl font-bold text-secondary mb-6">Potential Savings</h3>
<p className="text-on-surface-variant text-lg leading-relaxed max-w-lg">
                        Our AI engine identified key optimizations in your deduction portfolio. You are currently leaving money on the table.
                    </p>
</div>
<div className="flex-shrink-0">
<div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-secondary p-1 flex items-center justify-center neon-glow-secondary">
<div className="bg-background w-full h-full rounded-full flex items-center justify-center">
<span className="material-symbols-outlined text-4xl text-secondary" data-icon="auto_awesome">auto_awesome</span>
</div>
</div>
</div>
</div>
</section>
{/*  Bento Grid: Deduction Cards  */}
<section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
{/*  80C Card  */}
<div className="group relative overflow-hidden rounded-xl bg-surface-container-highest p-8 transition-all hover:translate-y-[-4px]">
<div className="absolute top-0 left-0 w-1 h-full bg-secondary"></div>
<div className="flex justify-between items-start mb-12">
<div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-3xl" data-icon="check_circle" style={{fontVariationSettings: '"FILL" 1'}}>check_circle</span>
</div>
<span className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary py-1 px-3 bg-secondary/10 rounded-full">Optimized</span>
</div>
<h4 className="text-2xl font-bold mb-2">Section 80C</h4>
<p className="text-secondary font-bold text-sm mb-6 uppercase tracking-widest">Maximum Limit Reached</p>
<div className="mt-auto pt-6 border-t border-outline-variant/15 flex justify-between items-center">
<span className="text-on-surface-variant text-sm">Invested</span>
<span className="text-on-surface font-bold text-lg">₹1,50,000</span>
</div>
</div>
{/*  80D Card  */}
<div className="group relative overflow-hidden rounded-xl bg-surface-container-highest p-8 transition-all hover:translate-y-[-4px] border border-error/20">
<div className="absolute top-0 left-0 w-1 h-full bg-error"></div>
<div className="flex justify-between items-start mb-12">
<div className="w-14 h-14 rounded-2xl bg-error/10 flex items-center justify-center text-error">
<span className="material-symbols-outlined text-3xl" data-icon="medical_services">medical_services</span>
</div>
<span className="text-[10px] font-black uppercase tracking-[0.2em] text-error py-1 px-3 bg-error/10 rounded-full">Critical Gap</span>
</div>
<h4 className="text-2xl font-bold mb-2 text-on-surface">Section 80D</h4>
<p className="text-error font-bold text-sm mb-6 uppercase tracking-widest">Under-utilized</p>
<div className="mt-auto pt-6 border-t border-outline-variant/15 flex justify-between items-center">
<span className="text-on-surface-variant text-sm">Suggested</span>
<span className="text-error font-bold text-lg">+ ₹15,000</span>
</div>
</div>
{/*  80TTA Card  */}
<div className="group relative overflow-hidden rounded-xl bg-surface-container-highest p-8 transition-all hover:translate-y-[-4px]">
<div className="absolute top-0 left-0 w-1 h-full bg-secondary"></div>
<div className="flex justify-between items-start mb-12">
<div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-3xl" data-icon="savings">savings</span>
</div>
<span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant py-1 px-3 bg-surface-bright rounded-full">Passive</span>
</div>
<h4 className="text-2xl font-bold mb-2 text-on-surface">Section 80TTA</h4>
<p className="text-secondary font-bold text-sm mb-6 uppercase tracking-widest">Optimal Status</p>
<div className="mt-auto pt-6 border-t border-outline-variant/15 flex justify-between items-center">
<span className="text-on-surface-variant text-sm">Tax Free</span>
<span className="text-on-surface font-bold text-lg">₹10,000</span>
</div>
</div>
</section>
{/*  AI Comparison Section  */}
<section className="space-y-12">
<div className="flex items-center gap-4">
<div className="h-[2px] w-12 bg-tertiary"></div>
<h2 className="text-2xl font-bold tracking-tight">Regime Comparison Analysis</h2>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
{/*  Old Regime  */}
<div className="p-10 rounded-xl bg-surface-container flex flex-col justify-between group">
<div>
<div className="flex justify-between items-center mb-10">
<h3 className="text-on-surface-variant text-sm font-black uppercase tracking-widest">OLD Tax Regime</h3>
<span className="text-error font-bold text-xs uppercase">Inefficient</span>
</div>
<div className="space-y-8">
<div className="flex justify-between items-end border-b border-outline-variant/10 pb-4">
<span className="text-on-surface-variant">Taxable Income</span>
<span className="text-xl font-bold">₹12,40,000</span>
</div>
<div className="flex justify-between items-end border-b border-outline-variant/10 pb-4">
<span className="text-on-surface-variant">Total Deductions</span>
<span className="text-xl font-bold text-secondary">₹2,10,000</span>
</div>
<div className="flex justify-between items-end pt-4">
<span className="text-on-surface-variant">Effective Tax Pay</span>
<span className="text-3xl font-black">₹1,85,400</span>
</div>
</div>
</div>
<button className="mt-12 w-full py-4 rounded-full border border-outline-variant/20 text-on-surface-variant font-bold text-sm tracking-widest uppercase hover:bg-surface-bright transition-all">
                        View Detailed Breakdown
                    </button>
</div>
{/*  New Regime (Recommended)  */}
<div className="relative p-10 rounded-xl bg-surface-container-high border-2 border-secondary shadow-[0_0_40px_rgba(90,248,251,0.1)] flex flex-col justify-between overflow-hidden">
<div className="absolute -top-12 -right-12 w-32 h-32 bg-secondary/10 blur-3xl rounded-full"></div>
<div>
<div className="flex justify-between items-center mb-10">
<h3 className="text-secondary text-sm font-black uppercase tracking-widest">NEW Tax Regime</h3>
<div className="flex items-center gap-2 bg-secondary text-on-secondary px-4 py-1.5 rounded-full shadow-lg">
<span className="material-symbols-outlined text-sm" data-icon="stars" style={{fontVariationSettings: '"FILL" 1'}}>stars</span>
<span className="text-[10px] font-black uppercase tracking-wider">Recommended</span>
</div>
</div>
<div className="space-y-8">
<div className="flex justify-between items-end border-b border-outline-variant/20 pb-4">
<span className="text-on-surface">Taxable Income</span>
<span className="text-xl font-bold">₹14,50,000</span>
</div>
<div className="flex justify-between items-end border-b border-outline-variant/20 pb-4">
<span className="text-on-surface">Standard Deduction</span>
<span className="text-xl font-bold text-secondary">₹75,000</span>
</div>
<div className="flex justify-between items-end pt-4">
<div>
<span className="text-secondary font-black text-xs uppercase tracking-widest block mb-1">Tax Liability</span>
<span className="text-3xl font-black text-on-surface">₹90,400</span>
</div>
<div className="text-right">
<span className="text-tertiary font-bold text-xs uppercase block">You Save</span>
<span className="text-2xl font-black text-tertiary">₹95,000</span>
</div>
</div>
</div>
</div>
<button className="mt-12 w-full py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-on-primary font-black text-sm tracking-widest uppercase shadow-xl active:scale-95 transition-transform">
                        Switch to New Regime
                    </button>
</div>
</div>
</section>
{/*  AI Insight Box  */}
<section className="mt-20">
<div className="bg-surface-container-highest rounded-xl p-8 border-l-4 border-tertiary relative overflow-hidden">
<div className="absolute right-0 top-0 opacity-10">
<span className="material-symbols-outlined text-[10rem]" data-icon="psychology">psychology</span>
</div>
<div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
<div className="text-tertiary">
<span className="material-symbols-outlined text-5xl" data-icon="auto_awesome" style={{fontVariationSettings: '"FILL" 1'}}>auto_awesome</span>
</div>
<div>
<h4 className="text-xl font-bold mb-2">Mentor Strategy Insight</h4>
<p className="text-on-surface-variant max-w-3xl leading-relaxed">
                            Based on your projected income growth of <span className="text-secondary font-bold">18% YoY</span>, switching to the New Tax Regime will result in a cumulative saving of <span className="text-on-surface font-bold">₹4.2 Lakhs</span> over the next 3 years. We recommend reallocating the tax savings into your <span className="text-secondary underline underline-offset-4">Aggressive Growth Portfolio</span>.
                        </p>
</div>
</div>
</div>
</section>
</main>
    </div>
</nav>

    </div>
  );
};

export default StitchTax;