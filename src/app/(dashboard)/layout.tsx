"use client";
import { clsx } from 'clsx';
import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans text-foreground">
      <Sidebar 
        isCollapsed={isSidebarCollapsed} 
        toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
      />
      <main 
        className={clsx(
          "flex-1 h-full overflow-hidden flex flex-col bg-background relative transition-all duration-300 ease-in-out",
          isSidebarCollapsed ? "ml-[80px]" : "ml-[280px]"
        )}
      >
        {children}
      </main>
    </div>
  );
}
