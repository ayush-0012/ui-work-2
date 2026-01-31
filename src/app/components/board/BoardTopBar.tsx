import { clsx } from 'clsx';
import { CheckCircle2, Flag, LayoutGrid, List, Search, Tag, Users } from 'lucide-react';

interface BoardTopBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  viewMode: 'board' | 'list';
  onViewModeChange: (mode: 'board' | 'list') => void;
}

export default function BoardTopBar({ searchQuery, onSearchChange, viewMode, onViewModeChange }: BoardTopBarProps) {
  return (
    <div className="flex flex-col gap-6 mb-8">
       {/* Title Row */}
       <div className="flex items-start justify-between">
          <div>
             <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                <span>Projects</span>
                <span>/</span>
                <span>Project Alpha</span>
                <span>/</span>
                <span className="text-white">Sprint 24</span>
             </div>
             <h1 className="text-3xl font-bold text-white mb-2">Sprint 24: Core Infrastructure</h1>
             <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                   <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                   <span>Oct 12 - Oct 26</span>
                </div>
                <span>•</span>
                <span>Goal: Improve API latency by 20%</span>
             </div>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="flex -space-x-2">
                {['https://i.pravatar.cc/100?img=33', 'https://i.pravatar.cc/100?img=47', 'https://i.pravatar.cc/100?img=12'].map((src, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-background overflow-hidden">
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-background bg-accent text-white text-[10px] font-bold flex items-center justify-center">
                  +2
                </div>
             </div>
             <button className="bg-primary hover:bg-primary-hover text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-2 shadow-lg shadow-primary/20">
               <CheckCircle2 size={16} />
               Complete Sprint
             </button>
          </div>
       </div>
       
       {/* Filters Row */}
       <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Filter by text" 
                  className="bg-card border border-white/10 rounded-lg pl-9 pr-4 py-1.5 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary w-64"
                />
             </div>
             <div className="h-6 w-px bg-white/10 mx-1"></div>
             <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-transparent hover:bg-white/5 text-muted-foreground hover:text-white text-sm transition-colors">
                <Users size={14} />
                <span>Assignee</span>
             </button>
             <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-transparent hover:bg-white/5 text-muted-foreground hover:text-white text-sm transition-colors">
                <Tag size={14} />
                <span>Label</span>
             </button>
             <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-transparent hover:bg-white/5 text-muted-foreground hover:text-white text-sm transition-colors">
                <Flag size={14} />
                <span>Priority</span>
             </button>
          </div>
          
          <div className="flex items-center gap-2 bg-card border border-white/10 p-1 rounded-lg">
             <button 
                onClick={() => onViewModeChange('board')}
                className={clsx("p-1.5 rounded transition-colors", viewMode === 'board' ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white")}
             >
               <LayoutGrid size={16} />
             </button>
             <button 
                onClick={() => onViewModeChange('list')}
                className={clsx("p-1.5 rounded transition-colors", viewMode === 'list' ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white")}
             >
               <List size={16} />
             </button>
          </div>
       </div>
    </div>
  );
}
