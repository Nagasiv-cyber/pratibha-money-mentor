import React from 'react';
import { cn } from '../../lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, fullWidth = true, ...props }, ref) => {
    return (
      <div className={cn("flex flex-col space-y-1.5", fullWidth && "w-full", className)}>
        {label && (
          <label className="text-xs font-medium text-text-primary">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            "flex w-full rounded-md border py-3 px-4 text-base bg-white transition-all duration-100",
            "placeholder:text-text-secondary focus:outline-none focus:ring-4",
            error 
              ? "border-error text-text-primary focus:border-error focus:ring-error/10" 
              : "border-border text-text-primary focus:border-primary-main focus:ring-primary-main/10",
            props.disabled && "cursor-not-allowed opacity-50"
          )}
          {...props}
        />
        {(error || helperText) && (
          <span className={cn("text-xs", error ? "text-error" : "text-text-secondary")}>
            {error || helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
