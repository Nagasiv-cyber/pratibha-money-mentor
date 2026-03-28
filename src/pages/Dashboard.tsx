import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Flame, Landmark, Activity, HeartPulse } from 'lucide-react';

export function Dashboard() {
  return (
    <div className="flex flex-col space-y-8 animate-fade-in bg-background-primary min-h-screen">
      
      {/* ZONE 1 (Hero & Health Score) */}
      <section className="flex flex-col items-center justify-center p-8 bg-hero rounded-b-3xl shadow-lg relative overflow-hidden">
        <h2 className="text-2xl md:text-3xl font-bold mb-1 text-center text-white drop-shadow-md">Your Money Health Score</h2>
        <p className="text-sm text-white/90 mb-6 text-center">6/10 — Below Average</p>
        
        {/* Colorful Score representation */}
        <div className="relative w-48 h-48 md:w-56 md:h-56 mb-8 flex items-center justify-center bg-white rounded-full shadow-2xl transition-transform hover:scale-105 duration-300">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#F8F9FA" strokeWidth="8" />
            <circle 
              cx="50" cy="50" r="45" fill="none" 
              stroke="#F39C12" 
              strokeWidth="8" 
              strokeDasharray="283" 
              strokeDashoffset={283 - (283 * 0.6)} 
              className="transition-all duration-1000 ease-out filter drop-shadow-[0_0_8px_rgba(243,156,18,0.6)]"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
            <span className="text-5xl font-bold text-brand-primary mb-1">6<span className="text-2xl text-text-secondary">/10</span></span>
            <span className="text-xs font-medium text-text-secondary text-center px-4">Money Health<br />Score</span>
          </div>
        </div>

        <Button size="lg" className="w-full md:w-auto shadow-xl px-12 py-4 text-lg bg-fire hover:shadow-2xl hover:-translate-y-1">
          Get Your Personalized Plan
        </Button>
      </section>

      {/* ZONE 2 (Gaps & Actions) */}
      <section className="w-full flex flex-col space-y-4 px-4">
        <h3 className="text-xl font-bold text-text-primary mb-2">Your Financial Gaps</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card hoverable className="bg-fire text-white shadow-lg relative overflow-hidden group">
            <CardContent className="flex flex-col p-4 z-10 relative">
              <div className="flex items-center space-x-2 font-bold mb-2">
                <Landmark size={24} className="group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />
                <span className="text-lg">Emergency Fund</span>
              </div>
              <p className="text-sm font-medium mb-1 flex items-center">
                <span className="w-3 h-3 rounded-full bg-error animate-pulse mr-2"></span>
                Gap Identified
              </p>
              <p className="text-sm mt-1 opacity-90">Need <span className="font-mono font-bold text-xl drop-shadow-sm">₹15L</span> more</p>
            </CardContent>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </Card>

          <Card hoverable className="bg-gold text-text-dark shadow-lg relative overflow-hidden group">
            <CardContent className="flex flex-col p-4 z-10 relative">
              <div className="flex items-center space-x-2 font-bold mb-2">
                <Activity size={24} className="group-hover:scale-110 -group-hover:translate-y-1 transition-transform duration-300" />
                <span className="text-lg">Tax Deductions</span>
              </div>
              <p className="text-sm font-medium mb-1 flex items-center">
                <span className="w-3 h-3 rounded-full bg-error animate-pulse mr-2"></span>
                Gap Identified
              </p>
              <p className="text-sm mt-1 opacity-90">Missing <span className="font-mono font-bold text-xl text-error drop-shadow-sm">₹50K</span> in savings</p>
            </CardContent>
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </Card>

          <Card hoverable className="bg-magenta text-white shadow-lg relative overflow-hidden group">
            <CardContent className="flex flex-col p-4 z-10 relative">
              <div className="flex items-center space-x-2 font-bold mb-2">
                <HeartPulse size={24} className="group-hover:scale-110 transition-transform duration-300" />
                <span className="text-lg">Investments</span>
              </div>
              <p className="text-sm font-medium mb-1 flex items-center">
                <span className="px-2 py-0.5 bg-warning text-white font-bold rounded mr-2 text-xs">⚠</span>
                Review Needed
              </p>
              <p className="text-sm mt-1 opacity-90">Overlapping holdings</p>
              <Button variant="secondary" className="mt-3 bg-white/20 hover:bg-white/30 border-none text-white w-max" size="sm">Review Overlaps</Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ZONE 3 (Quick Actions) */}
      <section className="w-full flex flex-col space-y-4 px-4 pb-8">
        <h4 className="text-sm font-medium text-text-secondary mb-2 uppercase tracking-wider">Quick Actions</h4>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Link to="/fire" className="contents">
            <Button variant="secondary" className="w-full bg-teal text-white border-none shadow-md group">
              <span className="group-hover:scale-105 transition-transform font-bold">FIRE Plan</span>
            </Button>
          </Link>
          <Link to="/stitch/tax" className="contents">
            <Button variant="secondary" className="w-full bg-gold text-text-dark border-none shadow-md group">
               <span className="group-hover:scale-105 transition-transform font-bold">Tax Wizard</span>
            </Button>
          </Link>
          <Link to="/stitch/portfolio" className="contents">
            <Button variant="secondary" className="w-full bg-purple text-white border-none shadow-md group">
               <span className="group-hover:scale-105 transition-transform font-bold">Portfolio</span>
            </Button>
          </Link>
          <Link to="/stitch/dashboard-light" className="contents">
            <Button variant="secondary" className="w-full bg-pink-gold text-text-dark border-none shadow-md group">
               <span className="group-hover:scale-105 transition-transform font-bold">Light Dash</span>
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
}
