import React from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { AlertCircle, PlusCircle, CheckCircle } from 'lucide-react';

export function CouplesMoney() {
  return (
    <div className="flex flex-col space-y-6 animate-fade-in pb-8 bg-background-primary min-h-screen">
      
      <header className="mb-2 bg-magenta p-6 rounded-b-3xl shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 flex opacity-20 hidden md:flex">
          <div className="w-24 h-24 rounded-full border-4 border-white -mr-8 z-10 bg-white/10"></div>
          <div className="w-24 h-24 rounded-full border-4 border-white bg-white/20 relative">
            {/* Animated connection line simulating profiles linking could go here if more time */}
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold font-display text-white mb-6 drop-shadow-md relative z-10">Joint Financial View</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
          <div className="bg-purple text-white p-5 rounded-xl shadow-[0_8px_25px_rgba(102,126,234,0.4)] transform hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-white/80 uppercase tracking-widest font-bold">Combined Income</p>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">📈</div>
            </div>
            <p className="text-4xl font-bold font-mono">₹75L</p>
            <p className="text-xs text-white/70 mt-3 underline hover:text-white cursor-pointer transition-colors">View Split</p>
          </div>
          
          <div className="bg-fire text-white p-5 rounded-xl shadow-[0_8px_25px_rgba(255,107,107,0.4)] transform hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-white/80 uppercase tracking-widest font-bold">Combined Expenses</p>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">💳</div>
            </div>
            <p className="text-3xl font-bold font-mono mt-1 pt-1">₹45L<span className="text-base text-white/70 font-sans font-normal">/yr</span></p>
          </div>
          
          <div className="bg-success text-white p-5 rounded-xl shadow-[0_8px_25px_rgba(46,204,113,0.4)] transform hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-[#2D5F7F] uppercase tracking-widest font-bold">Combined Net Worth</p>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">💎</div>
            </div>
            <p className="text-4xl font-bold font-mono text-[#2D5F7F]">₹50L</p>
          </div>
        </div>
      </header>

      <section className="mt-4 px-4">
        <h3 className="text-xl font-bold text-text-primary mb-4">Optimization Opportunities</h3>
        <div className="space-y-4">
          
          {/* HRA Card */}
          <Card hoverable className="bg-white border-l-4 border-l-[#F39C12] shadow-sm hover:shadow-lg transition-all">
            <CardContent className="flex flex-col md:flex-row md:items-center justify-between p-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 text-[#F39C12] font-bold mb-1 text-lg">
                  <AlertCircle size={22} className="animate-bounce" />
                  <span>HRA Optimization</span>
                </div>
                <p className="text-sm mt-3 text-text-primary font-medium">
                  Only Spouse 1 should claim HRA (₹12L) since they are in a higher bracket.
                </p>
                <div className="mt-4 flex flex-col md:flex-row md:items-center gap-3">
                  <p className="text-sm font-bold bg-green-50 text-success px-4 py-2 rounded-lg inline-flex items-center border border-success/20">
                     Save: ₹30K/year
                  </p>
                </div>
              </div>
              <div className="mt-4 md:mt-0 md:ml-6 flex items-center justify-end">
                <Button className="w-full md:w-auto bg-success hover:-translate-y-1 hover:shadow-lg">
                  Optimize →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* NPS Card */}
          <Card hoverable className="bg-white border-l-4 border-l-[#667EEA] shadow-sm hover:shadow-lg transition-all">
            <CardContent className="flex flex-col md:flex-row md:items-center justify-between p-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 text-[#667EEA] font-bold mb-1 text-lg">
                  <AlertCircle size={22} className="hover:rotate-12 transition-transform" />
                  <span>NPS Matching</span>
                </div>
                <p className="text-sm mt-3 text-text-primary font-medium">
                  Spouse 2 should contribute ₹100K (higher tax bracket) to maximize efficiency.
                </p>
                <div className="mt-4 flex flex-col md:flex-row md:items-center gap-3">
                  <p className="text-sm font-bold bg-green-50 text-success px-4 py-2 rounded-lg inline-flex items-center border border-success/20">
                     Save: ₹38K/year
                  </p>
                </div>
              </div>
              <div className="mt-4 md:mt-0 md:ml-6 flex items-center justify-end">
                <Button className="w-full md:w-auto bg-purple hover:-translate-y-1 hover:shadow-lg shadow-[0_4px_15px_rgba(102,126,234,0.3)]">
                  Implement →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Insurance Card */}
          <Card hoverable className="bg-white border-l-4 border-l-[#E74C3C] shadow-sm hover:shadow-lg transition-all">
            <CardContent className="flex flex-col md:flex-row md:items-center justify-between p-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 text-[#E74C3C] font-bold mb-1 text-lg">
                  <CheckCircle size={22} className="hover:scale-110 transition-transform" />
                  <span>Insurance Dedup</span>
                </div>
                <p className="text-sm mt-3 text-text-primary font-medium">
                  Consolidate to one ₹50L term policy for family protection.
                </p>
                <div className="mt-4 flex flex-col md:flex-row md:items-center gap-3">
                   <p className="text-sm font-bold bg-green-50 text-success px-4 py-2 rounded-lg inline-flex items-center border border-success/20 animate-pulse">
                     Save: ₹15K/year
                  </p>
                </div>
              </div>
              <div className="mt-4 md:mt-0 md:ml-6 flex items-center justify-end">
                <Button className="w-full md:w-auto bg-fire hover:-translate-y-1 hover:shadow-lg shadow-[0_4px_15px_rgba(255,107,107,0.3)]">
                  Consolidate →
                </Button>
              </div>
            </CardContent>
          </Card>

        </div>
      </section>

      <div className="flex flex-col sm:flex-row gap-4 px-4 pt-6 mt-4 border-t border-border">
        <Button size="lg" className="flex-1 bg-teal hover:shadow-xl hover:-translate-y-1">View Full Plan</Button>
        <Button size="lg" variant="secondary" className="flex-1 gap-2 flex items-center justify-center bg-white">
          <PlusCircle size={20} /> Invite Partner
        </Button>
      </div>
    </div>
  );
}
