import React from 'react';
import { cn } from '../../lib/utils';

interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number; // 0 to 100
  label?: string;
  statusColor?: 'success' | 'warning' | 'error' | 'primary';
}

export function ProgressBar({ className, value, label, statusColor = 'success', ...props }: ProgressBarProps) {
  const boundedValue = Math.max(0, Math.min(100, value));
  
  const colors = {
    success: 'bg-success',
    warning: 'bg-warning',
    error: 'bg-error',
    primary: 'bg-primary-main'
  };

  return (
    <div className={cn("w-full", className)} {...props}>
      {label && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-medium text-text-primary">{label}</span>
          <span className="text-xs font-mono text-text-secondary">{boundedValue}%</span>
        </div>
      )}
      <div className="w-full bg-background-tertiary rounded-full h-2 overflow-hidden">
        <div 
          className={cn("h-full rounded-full transition-all duration-500 ease-in-out", colors[statusColor])}
          style={{ width: `${boundedValue}%` }}
        />
      </div>
    </div>
  );
}
