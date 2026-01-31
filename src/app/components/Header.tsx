"use client";
import { ChevronRight, Search } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex items-center justify-between px-8 py-6 sticky top-0 bg-background z-40 border-b border-white/[0.05]">
      {/* Breadcrumb */}
      <div>
        <h1 className="text-2xl font-semibold text-white mb-1">Orders</h1>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Operations</span>
          <ChevronRight size={14} />
          <span className="text-white font-medium">Orders</span>
        </div>
      </div>
      
      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative group">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
            <Search size={16} />
          </div>
          <input 
            type="text" 
            placeholder="Search orders, customers, or events..." 
            className="bg-card w-96 rounded-lg text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-all border border-white/[0.05] py-2.5 px-4 pl-10"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 pointer-events-none">
             <kbd className="bg-white/10 rounded px-1.5 py-0.5 text-[10px] text-muted-foreground font-mono border border-white/[0.05]">⌘</kbd>
             <kbd className="bg-white/10 rounded px-1.5 py-0.5 text-[10px] text-muted-foreground font-mono border border-white/[0.05]">K</kbd>
          </div>
        </div>
      </div>
    </header>
  );
}
