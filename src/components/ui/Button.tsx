import React from 'react';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'success' | 'warning';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth, isLoading, children, disabled, ...props }, ref) => {
    
    const baseStyles = "inline-flex items-center justify-center font-medium rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed";
    
    const variants = {
      primary: "bg-fire hover:shadow-lg hover:scale-105",
      secondary: "bg-teal hover:shadow-lg hover:scale-105",
      tertiary: "bg-transparent text-info hover:text-[#2980B9] hover:underline",
      success: "bg-success hover:shadow-lg hover:scale-105",
      warning: "bg-gradient-warning hover:shadow-lg hover:scale-105"
    };

    const sizes = {
      sm: "text-sm px-4 py-2",
      md: "text-base px-6 py-3",
      lg: "text-lg px-8 py-4",
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          "relative overflow-hidden text-white font-bold transition-all duration-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2",
          (variant === 'primary' || variant === 'secondary' || variant === 'success' || variant === 'warning') ? variants[variant as keyof typeof variants] : variants['tertiary'],
          variant !== 'tertiary' && sizes[size],
          fullWidth && "w-full",
          isLoading && "opacity-80 cursor-wait",
          className
        )}
        disabled={disabled || isLoading}
        onClick={(e) => {
          if (variant !== 'tertiary') {
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255,255,255,0.6)';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            ripple.style.animation = 'ripple 0.6s';
            
            // simple centering on click
            const rect = e.currentTarget.getBoundingClientRect();
            ripple.style.left = `${e.clientX - rect.left - 10}px`;
            ripple.style.top = `${e.clientY - rect.top - 10}px`;
            
            e.currentTarget.appendChild(ripple);
            
            setTimeout(() => {
              ripple.remove();
            }, 600);
          }
          if (props.onClick) props.onClick(e);
        }}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
