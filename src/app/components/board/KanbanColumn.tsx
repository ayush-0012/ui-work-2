"use client";
import { MoreHorizontal, Plus } from 'lucide-react';
import TaskCard, { Task } from './TaskCard';

interface ColumnProps {
  title: string;
  count: number;
  tasks: Task[];
  color: string;
  onAddProp?: () => void;
  onContextMenu?: (e: React.MouseEvent, id: string) => void;
}

export default function KanbanColumn({ title, count, tasks, onAddProp, onContextMenu }: ColumnProps) {
  return (
    <div className="flex flex-col h-full min-w-[320px] w-1/3">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-3">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{title}</h3>
          <span className="bg-white/10 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{count}</span>
        </div>
        <div className="flex gap-1">
           <button 
             onClick={onAddProp}
             className="text-muted-foreground hover:text-white transition-colors p-1 hover:bg-white/5 rounded"
           >
             <Plus size={16} />
           </button>
           <button className="text-muted-foreground hover:text-white transition-colors p-1 hover:bg-white/5 rounded">
             <MoreHorizontal size={16} />
           </button>
        </div>
      </div>
      
      {/* Lane */}
      <div className="flex-1 bg-white/[0.01] rounded-2xl border border-white/[0.02] p-2 flex flex-col gap-2 overflow-y-auto">
        {tasks.map(task => (
           <TaskCard 
             key={task.id} 
             task={task} 
             onContextMenu={onContextMenu} 
           />
        ))}
        
        <button 
          onClick={onAddProp}
          className="flex items-center gap-2 text-muted-foreground hover:text-white text-xs font-medium p-2 rounded-lg hover:bg-white/5 transition-colors mt-1"
        >
          <Plus size={14} />
          <span>New Issue</span>
        </button>
      </div>
    </div>
  );
}
