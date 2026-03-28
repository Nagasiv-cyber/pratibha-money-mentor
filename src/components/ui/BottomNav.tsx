import React from 'react';
import { Home, Flame, PieChart, CalendarHeart, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Link, useLocation } from 'react-router-dom';

export function BottomNav() {
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'FIRE', path: '/fire', icon: Flame },
    { label: 'Analyze', path: '/analyze', icon: PieChart },
    { label: 'Life', path: '/life-events', icon: CalendarHeart },
    { label: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-border z-50 md:hidden">
      <div className="flex items-center justify-around h-16 pb-safe">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || 
                           (item.path !== '/' && location.pathname.startsWith(item.path));
          const Icon = item.icon;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full pt-1 pb-1",
                isActive 
                  ? "text-primary-main border-t-2 border-primary-main" 
                  : "text-text-secondary border-t-2 border-transparent"
              )}
            >
              <Icon size={24} className="mb-0.5" />
              <span className="text-[10px] font-medium leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
