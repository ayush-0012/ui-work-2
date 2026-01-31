"use client";
import { clsx } from 'clsx';
import { Flag, MessageSquare, Paperclip, Signal } from 'lucide-react';

export type Priority = 'High' | 'Medium' | 'Low';
export type TaskType = 'Bug' | 'Feature' | 'Design';

export interface Task {
  id: string;
  key: string; // e.g. PROJ-120
  title: string;
  priority: Priority;
  type: TaskType;
  assignees: string[]; // urls or initials
  comments: number;
  status: 'BACKLOG' | 'TO DO' | 'IN PROGRESS'; // Added status
}

const PriorityBadge = ({ priority }: { priority: Priority }) => {
  const styles = {
    High: "bg-red-500/10 text-red-500 border-red-500/20",
    Medium: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    Low: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  };

  return (
    <span className={clsx("text-[10px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider", styles[priority])}>
      {priority}
    </span>
  );
};

export default function TaskCard({ task, onContextMenu }: { task: Task, onContextMenu?: (e: React.MouseEvent, id: string) => void }) {
  return (
    <div 
      onContextMenu={(e) => {
        if (onContextMenu) {
          e.preventDefault();
          onContextMenu(e, task.id);
        }
      }}
      className="group bg-card hover:bg-white/[0.02] border border-white/[0.05] rounded-xl p-3 shadow-sm transition-all cursor-pointer hover:border-white/10"
    >
       <div className="flex justify-between items-start mb-2">
         <span className="text-xs font-mono text-muted-foreground">{task.key}</span>
         <PriorityBadge priority={task.priority} />
       </div>
       
       <h4 className="text-sm font-medium text-white mb-3 leading-snug">
         {task.title}
       </h4>
       
       <div className="flex items-center justify-between">
         <div className="flex items-center gap-2">
           {task.type === 'Bug' && <div className="w-4 h-4 rounded items-center justify-center flex bg-red-500/20 text-red-500"><Signal size={10} /></div>}
           {task.type === 'Feature' && <div className="w-4 h-4 rounded items-center justify-center flex bg-emerald-500/20 text-emerald-500"><Flag size={10} /></div>}
           {task.type === 'Design' && <div className="w-4 h-4 rounded items-center justify-center flex bg-purple-500/20 text-purple-500"><Paperclip size={10} /></div>}
         
           {task.assignees.map((avatar, i) => (
             <div key={i} className="w-5 h-5 rounded-full bg-accent border border-card flex items-center justify-center text-[8px] overflow-hidden">
               {avatar.includes('http') ? <img src={avatar} alt="" className="w-full h-full object-cover" /> : avatar}
             </div>
           ))}
         </div>
         
         <div className="flex items-center gap-1 text-muted-foreground text-xs">
            <MessageSquare size={12} />
            <span>{task.comments}</span>
         </div>
       </div>
    </div>
  );
}
