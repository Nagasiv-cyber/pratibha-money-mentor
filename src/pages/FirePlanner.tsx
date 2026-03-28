import React from 'react';
import { MetricCard } from '../components/ui/MetricCard';
import { Button } from '../components/ui/Button';
import { Target, Clock, Wallet, CheckCircle } from 'lucide-react';

export function FirePlanner() {
  return (
    <div className="flex flex-col space-y-6 pb-6 animate-fade-in bg-background-primary min-h-screen">
      <header className="mb-2 bg-purple p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center text-white/80 text-xs mb-4">
          <span className="hover:underline cursor-pointer">Home</span>
          <span className="mx-2">/</span>
          <span className="font-bold text-white">FIRE Planner</span>
        </div>
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl md:text-4xl font-bold font-display text-white drop-shadow-md">Retire at 50</h1>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-success/20 text-white border border-success/30 backdrop-blur-sm shadow-sm animate-pulse">
            ✓ On Track
          </span>
        </div>
      </header>

      {/* Timeline Section */}
      <section className="mb-6 px-4">
        <div className="w-full bg-white rounded-xl border border-border p-6 shadow-md hover:shadow-lg transition-shadow">
          <div className="flex justify-between text-sm font-medium mb-3 text-text-primary">
            <div className="flex flex-col">
              <span className="font-bold text-xl text-brand-primary">32</span>
              <span className="text-text-secondary text-xs">Now</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="font-bold text-xl text-brand-secondary">50</span>
              <span className="text-text-secondary text-xs">Retirement</span>
            </div>
          </div>
          
          <div className="relative w-full h-4 bg-background-tertiary rounded-full overflow-hidden mb-3 shadow-inner">
            <div className="h-full bg-success rounded-full w-[35%] transition-all duration-1000"></div>
          </div>
          
          <p className="text-center text-sm font-bold text-transparent bg-clip-text bg-purple">
            18 years left
          </p>
        </div>
      </section>

      <section className="px-4">
        <h3 className="text-xl font-bold text-text-primary mb-4">Key Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard 
            className="bg-purple text-white"
            icon={<Target size={24} />}
            label="Target Amount"
            value="₹2.5Cr"
            subtext="For ₹30L annual spending"
          />
          <MetricCard 
            className="bg-fire text-white"
            icon={<Clock size={24} />}
            label="Time Left"
            value="18 yrs"
            subtext="Consistently closing gap"
          />
          <MetricCard 
            className="bg-success text-white"
            icon={<Wallet size={24} />}
            label="Monthly SIP"
            value="₹25K"
            trend={{ direction: 'up', value: '10%' }}
          />
          <MetricCard 
            className="bg-teal text-white"
            icon={<CheckCircle size={24} />}
            label="Progress"
            value="35%"
            subtext="Ahead of schedule"
          />
        </div>
      </section>

      <div className="flex flex-col sm:flex-row gap-4 mt-8 px-4 pt-4 border-t border-border">
        <Button size="lg" className="flex-1 bg-success hover:shadow-lg hover:-translate-y-1">View Monthly Plan</Button>
        <Button size="lg" variant="secondary" className="flex-1 bg-white text-text-primary hover:bg-gray-50 uppercase tracking-widest text-xs">Adjust Goals</Button>
      </div>
    </div>
  );
}
