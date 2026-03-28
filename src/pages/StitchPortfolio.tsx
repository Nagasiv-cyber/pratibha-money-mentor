import React from 'react';
import { Link } from 'react-router-dom';

const StitchPortfolio = () => {
  return (
    <div className={`stitch-generated  bg-background text-on-background font-body  pb-8`}>
      <style>{`
        .glass-panel { backdrop-filter: blur(20px); background: rgba(25, 37, 64, 0.6); }
        .glassmorphism { backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }
      `}</style>
      
{/*  TopAppBar  */}
<header className="relative  w-full z-10 bg-transparent rounded-2xl bg-[#060e20]/80 backdrop-blur-xl flex justify-between items-center px-6 py-4 w-full shadow-[0_10px_40px_-15px_rgba(255,141,135,0.06)]">
<div className="flex items-center gap-4">
<Link to="/" className="mr-2 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 p-2 rounded-full flex"><span className="material-symbols-outlined text-lg">arrow_back</span></Link>
<div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/30">
<img alt="Profile" className="w-full h-full object-cover" data-alt="professional user profile portrait with soft studio lighting and dark background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8PmdgXTPG6-JgYzQy6Af_hHpEU3TyLJGpDI2nqrnAj3A1aXb8swyKxctR61Lld65VptFay42FalxtYYIh_NzjHZUuhA-G-upN24l06--s8t2OEIcyX9djIn6pFbo0NuZY2iK-Lfn798EIpoGTciBnys1eTOR4V2h5ERfj9pV-8uNpLinD0q9An_8Ty7ePnN9DmQAFhDMPx4nrJMm0Ghuls2HEbLHf7XJ3P7ch1c_BP_YxXWQ0PVU8-qoVGpnrLF8q_Uhkryy763b1"/>
</div>
<span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-[#ff8d87] to-[#5af8fb] bg-clip-text text-transparent font-['Inter']">KINETIC</span>
</div>
<div className="flex items-center gap-6">
<nav className="hidden md:flex items-center gap-8 text-[#a3aac4] font-semibold text-sm tracking-wide">
<a className="hover:opacity-80 transition-opacity" href="#">Invest</a>
<a className="text-[#5af8fb] hover:opacity-80 transition-opacity" href="#">Portfolio</a>
<a className="hover:opacity-80 transition-opacity" href="#">Analytics</a>
</nav>
<button className="active:scale-95 transition-transform duration-200 text-[#ff8d87]">
<span className="material-symbols-outlined text-2xl" data-icon="notifications">notifications</span>
</button>
</div>
<div className="absolute bottom-0 left-0 bg-gradient-to-b from-[#192540] to-transparent h-px w-full opacity-20"></div>
</header>
<main className="pt-4 px-6 max-w-7xl mx-auto space-y-12">
{/*  Hero Section: Portfolio Overview  */}
<section className="asymmetric-grid items-end">
<div>
<span className="text-secondary font-label uppercase tracking-[0.2em] text-xs mb-4 block">Total Valuation</span>
<h1 className="text-6xl md:text-8xl font-black tracking-tighter text-on-surface leading-none mb-6">
                    $1,482,090<span className="text-secondary text-3xl md:text-4xl">.42</span>
</h1>
<div className="flex items-center gap-4">
<div className="flex items-center gap-1 text-secondary bg-secondary/10 px-4 py-2 rounded-full">
<span className="material-symbols-outlined text-sm" data-icon="trending_up">trending_up</span>
<span className="font-bold">+14.2%</span>
</div>
<span className="text-on-surface-variant text-sm tracking-tight">vs last quarter performance</span>
</div>
</div>
<div className="hidden md:block">
{/*  AI Mentor Insight  */}
<div className="surface-container-highest p-8 rounded-xl relative overflow-hidden glass-panel border-l-4 border-tertiary shadow-xl">
<div className="flex items-start gap-4">
<span className="material-symbols-outlined text-tertiary" data-icon="auto_awesome">auto_awesome</span>
<div>
<p className="text-on-surface font-semibold mb-2">Lumina AI Insight</p>
<p className="text-on-surface-variant text-sm leading-relaxed">Your portfolio is currently 14% overweight in Tech Stocks. I recommend rebalancing into Real Estate to maintain your risk profile.</p>
</div>
</div>
</div>
</div>
</section>
{/*  Main Bento Grid  */}
<div className="grid grid-cols-1 md:grid-cols-12 gap-8">
{/*  Asset Allocation Donut (Asymmetric Left)  */}
<div className="md:col-span-7 surface-container-low p-10 rounded-xl relative overflow-hidden group">
<h2 className="text-2xl font-bold tracking-tight text-on-surface mb-10">Asset Allocation</h2>
<div className="flex flex-col md:flex-row items-center justify-between gap-12">
<div className="relative w-64 h-64">
{/*  Simulated SVG Donut Chart  */}
<svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
{/*  Stocks 60%  */}
<circle className="drop-shadow-[0_0_8px_rgba(255,141,135,0.4)]" cx="50" cy="50" fill="transparent" r="40" stroke="#ff8d87" strokeDasharray="150.8 100.5" strokeWidth="12"></circle>
{/*  Bonds 20%  */}
<circle className="drop-shadow-[0_0_8px_rgba(90,248,251,0.4)]" cx="50" cy="50" fill="transparent" r="40" stroke="#5af8fb" strokeDasharray="50.2 201.1" strokeDashoffset="-150.8" strokeWidth="12"></circle>
{/*  Real Estate 10%  */}
<circle className="drop-shadow-[0_0_8px_rgba(255,81,250,0.4)]" cx="50" cy="50" fill="transparent" r="40" stroke="#ff51fa" strokeDasharray="25.1 226.2" strokeDashoffset="-201.0" strokeWidth="12"></circle>
{/*  Crypto 10%  */}
<circle cx="50" cy="50" fill="transparent" r="40" stroke="#1f2b49" strokeDasharray="25.1 226.2" strokeDashoffset="-226.1" strokeWidth="12"></circle>
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center text-center">
<span className="text-on-surface-variant text-[10px] uppercase tracking-widest">Balanced</span>
<span className="text-3xl font-black text-on-surface">Diversified</span>
</div>
</div>
<div className="flex-1 space-y-6 w-full">
<div className="flex justify-between items-center group/item transition-all hover:translate-x-2">
<div className="flex items-center gap-3">
<div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_#ff8d87]"></div>
<span className="text-on-surface font-medium">Stocks</span>
</div>
<span className="text-on-surface font-bold">60%</span>
</div>
<div className="flex justify-between items-center group/item transition-all hover:translate-x-2">
<div className="flex items-center gap-3">
<div className="w-3 h-3 rounded-full bg-secondary shadow-[0_0_10px_#5af8fb]"></div>
<span className="text-on-surface font-medium">Bonds</span>
</div>
<span className="text-on-surface font-bold">20%</span>
</div>
<div className="flex justify-between items-center group/item transition-all hover:translate-x-2">
<div className="flex items-center gap-3">
<div className="w-3 h-3 rounded-full bg-tertiary shadow-[0_0_10px_#ff51fa]"></div>
<span className="text-on-surface font-medium">Real Estate</span>
</div>
<span className="text-on-surface font-bold">10%</span>
</div>
<div className="flex justify-between items-center group/item transition-all hover:translate-x-2">
<div className="flex items-center gap-3">
<div className="w-3 h-3 rounded-full bg-surface-bright"></div>
<span className="text-on-surface font-medium">Crypto</span>
</div>
<span className="text-on-surface font-bold">10%</span>
</div>
</div>
</div>
</div>
{/*  Top Performers (Stacked)  */}
<div className="md:col-span-5 flex flex-col gap-6">
<h2 className="text-2xl font-bold tracking-tight text-on-surface">Top Performers</h2>
<div className="surface-container-highest p-6 rounded-xl glass-panel relative group overflow-hidden transition-all hover:scale-[1.02]">
<div className="flex justify-between items-start mb-4">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center border border-secondary/20">
<span className="material-symbols-outlined text-secondary" data-icon="apple">ios</span>
</div>
<div>
<h3 className="text-on-surface font-bold">AAPL</h3>
<p className="text-on-surface-variant text-xs">Apple Inc.</p>
</div>
</div>
<div className="text-right">
<span className="text-secondary font-black text-xl">+12.4%</span>
<div className="h-1 w-full bg-secondary/20 mt-1 rounded-full overflow-hidden">
<div className="h-full bg-secondary w-3/4"></div>
</div>
</div>
</div>
{/*  Abstract Trend Line  */}
<div className="h-12 w-full mt-2 overflow-hidden opacity-50">
<svg className="w-full h-full stroke-secondary fill-none stroke-2" viewBox="0 0 200 40">
<path d="M0 35 Q 20 30, 40 38 T 80 20 T 120 25 T 160 10 T 200 5"></path>
</svg>
</div>
</div>
<div className="surface-container-highest p-6 rounded-xl glass-panel relative group overflow-hidden transition-all hover:scale-[1.02]">
<div className="flex justify-between items-start mb-4">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-full bg-tertiary/10 flex items-center justify-center border border-tertiary/20">
<span className="material-symbols-outlined text-tertiary" data-icon="currency_bitcoin">currency_bitcoin</span>
</div>
<div>
<h3 className="text-on-surface font-bold">ETH</h3>
<p className="text-on-surface-variant text-xs">Ethereum Network</p>
</div>
</div>
<div className="text-right">
<span className="text-tertiary font-black text-xl">+8.1%</span>
<div className="h-1 w-full bg-tertiary/20 mt-1 rounded-full overflow-hidden">
<div className="h-full bg-tertiary w-1/2"></div>
</div>
</div>
</div>
<div className="h-12 w-full mt-2 overflow-hidden opacity-50">
<svg className="w-full h-full stroke-tertiary fill-none stroke-2" viewBox="0 0 200 40">
<path d="M0 38 Q 25 35, 50 30 T 100 35 T 150 20 T 200 15"></path>
</svg>
</div>
</div>
</div>
</div>
{/*  Needs Review Section  */}
<section className="space-y-8">
<div className="flex items-center justify-between">
<h2 className="text-2xl font-bold tracking-tight text-on-surface">Needs Review</h2>
<button className="text-secondary text-sm font-bold uppercase tracking-widest hover:opacity-70 transition-opacity">View All Warnings</button>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
{/*  Drift Warning  */}
<div className="surface-container p-8 rounded-xl border border-error/10 hover:border-error/30 transition-colors">
<div className="flex items-center gap-4 mb-6">
<div className="w-12 h-12 rounded-lg bg-error/10 flex items-center justify-center text-error">
<span className="material-symbols-outlined" data-icon="warning">warning</span>
</div>
<div>
<span className="text-error font-bold block">Portfolio Drift</span>
<span className="text-on-surface-variant text-xs">+14% deviation</span>
</div>
</div>
<p className="text-on-surface-variant text-sm leading-relaxed mb-6">Your current holdings have drifted significantly from your target allocation of 60/20/10/10.</p>
<button className="w-full py-3 rounded-full bg-surface-bright text-on-surface font-bold text-sm hover:bg-surface-container-high transition-colors">Rebalance Now</button>
</div>
{/*  Underperformer  */}
<div className="surface-container p-8 rounded-xl border border-error/10 hover:border-error/30 transition-colors">
<div className="flex items-center gap-4 mb-6">
<div className="w-12 h-12 rounded-lg bg-error/10 flex items-center justify-center text-error">
<span className="material-symbols-outlined" data-icon="trending_down">trending_down</span>
</div>
<div>
<span className="text-error font-bold block">TSLA</span>
<span className="text-on-surface-variant text-xs">-5.2% monthly</span>
</div>
</div>
<p className="text-on-surface-variant text-sm leading-relaxed mb-6">This asset is underperforming relative to the S&amp;P 500 index by 8.4% this quarter.</p>
<button className="w-full py-3 rounded-full bg-surface-bright text-on-surface font-bold text-sm hover:bg-surface-container-high transition-colors">Analyze Asset</button>
</div>
{/*  Liquidity Alert  */}
<div className="surface-container p-8 rounded-xl border border-error/10 hover:border-error/30 transition-colors">
<div className="flex items-center gap-4 mb-6">
<div className="w-12 h-12 rounded-lg bg-error/10 flex items-center justify-center text-error">
<span className="material-symbols-outlined" data-icon="water_drop">water_drop</span>
</div>
<div>
<span className="text-error font-bold block">Low Liquidity</span>
<span className="text-on-surface-variant text-xs">Cash &lt; 2%</span>
</div>
</div>
<p className="text-on-surface-variant text-sm leading-relaxed mb-6">Your cash reserves are below your defined safety threshold for market volatility protection.</p>
<button className="w-full py-3 rounded-full bg-surface-bright text-on-surface font-bold text-sm hover:bg-surface-container-high transition-colors">Deposit Cash</button>
</div>
</div>
</section>
{/*  Transaction History / Detail (Asymmetric Component)  */}
<section className="surface-container-low rounded-xl p-10 overflow-hidden relative">
<div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-secondary/5 to-transparent pointer-events-none"></div>
<h2 className="text-2xl font-bold tracking-tight text-on-surface mb-8">Recent Activity</h2>
<div className="space-y-4">
<div className="flex items-center justify-between p-4 rounded-lg bg-surface-container-highest/40 hover:bg-surface-container-highest transition-colors">
<div className="flex items-center gap-6">
<span className="material-symbols-outlined text-secondary" data-icon="shopping_cart">shopping_cart</span>
<div>
<p className="text-on-surface font-semibold">Buy NVDA</p>
<p className="text-on-surface-variant text-xs">Oct 24, 2023 • 14:32</p>
</div>
</div>
<div className="text-right">
<p className="text-on-surface font-bold">+$12,400.00</p>
<p className="text-secondary text-xs uppercase tracking-tighter">Completed</p>
</div>
</div>
<div className="flex items-center justify-between p-4 rounded-lg bg-surface-container-highest/40 hover:bg-surface-container-highest transition-colors">
<div className="flex items-center gap-6">
<span className="material-symbols-outlined text-tertiary" data-icon="swap_horiz">swap_horiz</span>
<div>
<p className="text-on-surface font-semibold">Rebalance Portfolio</p>
<p className="text-on-surface-variant text-xs">Oct 22, 2023 • 09:15</p>
</div>
</div>
<div className="text-right">
<p className="text-on-surface font-bold">Rebalanced</p>
<p className="text-on-surface-variant text-xs uppercase tracking-tighter">AI Optimized</p>
</div>
</div>
<div className="flex items-center justify-between p-4 rounded-lg bg-surface-container-highest/40 hover:bg-surface-container-highest transition-colors">
<div className="flex items-center gap-6">
<span className="material-symbols-outlined text-primary" data-icon="account_balance_wallet">account_balance_wallet</span>
<div>
<p className="text-on-surface font-semibold">Dividend Received (AAPL)</p>
<p className="text-on-surface-variant text-xs">Oct 20, 2023 • 18:00</p>
</div>
</div>
<div className="text-right">
<p className="text-secondary font-bold">+$842.12</p>
<p className="text-on-surface-variant text-xs uppercase tracking-tighter">Reinvested</p>
</div>
</div>
</div>
</section>
</main>
    </div>
  );
};

export default StitchPortfolio;