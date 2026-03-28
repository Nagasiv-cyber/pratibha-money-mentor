import React from 'react';
import { cn } from '../../lib/utils';
import { Card } from './Card';

interface MetricCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: React.ReactNode;
  label: string;
  value: string;
  subtext?: string;
  trend?: {
    direction: 'up' | 'down';
    value: string;
  };
}

export function MetricCard({ className, icon, label, value, subtext, trend, ...props }: MetricCardProps) {
  return (
    <Card className={cn("flex flex-col group relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1", className)} hoverable {...props}>
      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="flex items-center space-x-3 mb-2 z-10 relative">
        <div className="p-2 rounded-full bg-white/20 text-current backdrop-blur-sm group-hover:-translate-y-1 transition-transform">
          {icon}
        </div>
        <span className="text-xs font-medium opacity-80 uppercase tracking-wider">{label}</span>
      </div>
      <div className="mt-1 flex items-baseline justify-between z-10 relative">
        <span className="text-[28px] font-bold font-mono drop-shadow-sm group-hover:scale-105 transition-transform origin-left">{value}</span>
      </div>
      {(subtext || trend) && (
        <div className="mt-2 flex items-center space-x-2 text-xs z-10 relative opacity-90">
          {trend && (
            <span
              className={cn(
                "font-medium flex items-center px-1.5 py-0.5 rounded",
                trend.direction === 'up' ? "bg-success/20" : "bg-error/20"
              )}
            >
              {trend.direction === 'up' ? '↑' : '↓'} {trend.value}
            </span>
          )}
          {subtext && <span>{subtext}</span>}
        </div>
      )}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </Card>
  );
}
