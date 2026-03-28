import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { LayoutDashboard } from 'lucide-react';

export function TopNav() {
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'FIRE', path: '/fire' },
    { label: 'Analyze', path: '/analyze' },
    { label: 'Life Events', path: '/life-events' },
    { label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="hidden md:flex items-center justify-between px-8 h-16 bg-white border-b border-border sticky top-0 z-50">
      <div className="flex items-center space-x-8">
        <Link to="/" className="flex items-center space-x-2 text-primary-dark font-bold text-lg">
          <LayoutDashboard className="text-primary-main" />
          <span>Prathiba</span>
        </Link>
        
        <div className="flex items-center space-x-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || 
                           (item.path !== '/' && location.pathname.startsWith(item.path));
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary-lightest text-primary-dark"
                    : "text-text-secondary hover:bg-background-tertiary hover:text-text-primary"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        {/* Placeholder for desktop specific actions (Search, Notifications) */}
        <div className="w-8 h-8 bg-primary-lightest rounded-full flex items-center justify-center text-primary-main font-bold">
          K
        </div>
      </div>
    </nav>
  );
}
