import React from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ShieldAlert, HeartPulse, PiggyBank, ArrowRight } from 'lucide-react';

export function TaxWizard() {
  return (
    <div className="flex flex-col space-y-8 animate-fade-in bg-background-primary min-h-screen pb-8">
      
      {/* Header */}
      <header className="mb-2 bg-gold p-6 rounded-b-3xl shadow-lg relative overflow-hidden">
        <div className="flex items-center text-text-dark/80 text-xs mb-4 relative z-10">
          <span className="hover:underline cursor-pointer">Analyze</span>
          <span className="mx-2">/</span>
          <span className="font-bold text-text-dark">Tax Wizard</span>
        </div>
        
        {/* Deductions Found Area */}
        <div className="bg-success p-6 rounded-2xl shadow-[0_0_20px_rgba(46,204,113,0.4)] animate-pulse-glow relative z-10 mt-4 border border-white/40">
          <h1 className="text-3xl md:text-4xl font-bold font-display text-white drop-shadow-md flex items-center gap-3">
            <span className="text-4xl">📊</span> ₹2.5L Found!
          </h1>
          <p className="text-xl text-white/90 font-bold mt-2">Potential tax savings: ₹95,000 / year</p>
        </div>
      </header>

      <section className="px-4">
        <h3 className="text-xl font-bold text-text-primary mb-4">Deductions Identified</h3>
        <div className="space-y-4">
          
          {/* 80C Card */}
          <Card hoverable className="border-l-4 border-l-[#667EEA] group relative overflow-hidden shadow-sm hover:shadow-lg transition-all">
            <CardContent className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-white relative z-10">
              <div className="flex-1">
                <div className="flex items-center space-x-2 text-transparent bg-clip-text bg-purple font-bold mb-1 text-lg">
                  <ShieldAlert size={22} className="text-[#667EEA] group-hover:scale-110 transition-transform" />
                  <span>80C (Limit ₹1.5L)</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm mt-3">
                  <div>
                    <p className="text-text-secondary">Current:</p>
                    <p className="font-mono font-bold text-lg">₹0</p>
                  </div>
                  <div>
                    <p className="text-text-secondary">Opportunity:</p>
                    <p className="font-mono text-success font-bold text-lg bg-green-50 px-2 rounded inline-block">+₹1.5L</p>
                  </div>
                </div>
                <p className="text-sm mt-3 font-bold text-success">
                  Tax Savings: ₹38K
                </p>
              </div>
              <div className="mt-4 md:mt-0 md:ml-6 flex items-center justify-end">
                <Button className="bg-purple hover:-translate-y-1 hover:shadow-lg whitespace-nowrap">
                  Claim Now <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 80D Card */}
          <Card hoverable className="border-l-4 border-l-[#4ECDC4] group relative overflow-hidden shadow-sm hover:shadow-lg transition-all">
            <CardContent className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-white relative z-10">
              <div className="flex-1">
                <div className="flex items-center space-x-2 text-transparent bg-clip-text bg-teal font-bold mb-1 text-lg">
                  <HeartPulse size={22} className="text-[#4ECDC4] group-hover:scale-110 transition-transform" />
                  <span>80D (Medical)</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm mt-3">
                  <div>
                    <p className="text-text-secondary">Current:</p>
                    <p className="font-mono font-bold text-lg">₹0</p>
                  </div>
                  <div>
                    <p className="text-text-secondary">Opportunity:</p>
                    <p className="font-mono text-success font-bold text-lg bg-green-50 px-2 rounded inline-block">+₹25K premium</p>
                  </div>
                </div>
                <p className="text-sm mt-3 font-bold text-success">
                  Tax Savings: ₹6K
                </p>
              </div>
              <div className="mt-4 md:mt-0 md:ml-6 flex items-center justify-end">
                <Button className="bg-teal hover:-translate-y-1 hover:shadow-lg whitespace-nowrap">
                  Claim Now <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 80TTA Card */}
          <Card hoverable className="border-l-4 border-l-[#FFA751] group relative overflow-hidden shadow-sm hover:shadow-lg transition-all">
            <CardContent className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-white relative z-10">
              <div className="flex-1">
                <div className="flex items-center space-x-2 text-transparent bg-clip-text bg-gold font-bold mb-1 text-lg">
                  <PiggyBank size={22} className="text-[#FFA751] group-hover:scale-110 transition-transform" />
                  <span>80TTA (Savings Int.)</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm mt-3">
                  <div>
                    <p className="text-text-secondary">Current:</p>
                    <p className="font-mono font-bold text-lg">₹0</p>
                  </div>
                  <div>
                    <p className="text-text-secondary">Opportunity:</p>
                    <p className="font-mono text-success font-bold text-lg bg-green-50 px-2 rounded inline-block">+₹10K interest</p>
                  </div>
                </div>
                <p className="text-sm mt-3 font-bold text-success">
                  Tax Savings: ₹2K
                </p>
              </div>
              <div className="mt-4 md:mt-0 md:ml-6 flex items-center justify-end">
                <Button className="bg-gold text-text-dark border-none hover:-translate-y-1 hover:shadow-lg whitespace-nowrap">
                  Claim Now <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Regime Comparison */}
      <section className="px-4 mt-4">
        <h3 className="text-xl font-bold text-text-primary mb-4">Regime Comparison</h3>
        <div className="bg-white p-6 rounded-2xl shadow-md border border-border relative">
          <div className="flex flex-col md:flex-row justify-between relative z-10 gap-4">
            
            <div className="flex-1 bg-gradient-to-br from-[#FFB6B6] to-[#FFE0B2] p-6 rounded-xl border border-[#FF8C42] shadow-sm transform hover:scale-[1.02] transition-transform">
              <h4 className="text-sm font-bold text-[#5C4033] mb-2 uppercase tracking-wide">OLD Regime</h4>
              <p className="text-3xl font-bold font-mono text-[#5C4033]">₹12,00,000</p>
              <p className="text-sm text-[#5C4033]/80 mt-1 font-medium">Total Tax Payable</p>
            </div>
            
            <div className="flex items-center justify-center -my-4 md:my-0 md:-mx-4 z-20">
              <div className="bg-white rounded-full p-2 shadow-lg w-12 h-12 flex items-center justify-center font-bold text-text-secondary">VS</div>
            </div>

            <div className="flex-1 bg-gradient-to-br from-[#C8E6C9] to-[#A5D6A7] p-6 rounded-xl border border-success shadow-lg transform hover:scale-[1.02] transition-transform">
              <h4 className="text-sm font-bold text-[#27AE60] mb-2 uppercase tracking-wide flex items-center justify-between">
                NEW Regime
                <span className="bg-white/50 px-2 py-0.5 rounded text-xs">Recommended</span>
              </h4>
              <p className="text-3xl font-bold font-mono text-[#27AE60]">₹11,20,000</p>
              <p className="text-sm text-[#27AE60]/80 mt-1 font-medium">Total Tax Payable</p>
            </div>

          </div>

          <div className="text-center font-bold text-white text-xl bg-success py-4 rounded-xl mt-6 shadow-md animate-pulse">
            Wait! You can save ₹80K/year heavily switching!
          </div>
        </div>
      </section>

      <div className="flex flex-col sm:flex-row gap-4 px-4 pt-4 border-t border-border mt-4">
        <Button size="lg" className="flex-1 bg-success hover:shadow-xl hover:-translate-y-1">Start Implementation</Button>
        <Button size="lg" variant="secondary" className="flex-1 flex items-center justify-center bg-white">
          Compare Details <ArrowRight size={16} className="ml-2" />
        </Button>
      </div>

    </div>
  );
}
