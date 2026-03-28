import React from 'react';
import { Outlet } from 'react-router-dom';
import { TopNav } from '../ui/TopNav';
import { BottomNav } from '../ui/BottomNav';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background-primary flex flex-col font-body text-text-primary">
      <TopNav />
      {/* 
        Main content container 
        Added pb-20 to ensure content doesn't get hidden behind the BottomNav on mobile 
      */}
      <main className="flex-1 w-full max-w-5xl mx-auto pb-24 md:pb-8 pt-4 px-4 md:px-8">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
