"use client";
import { clsx } from 'clsx';
import React from 'react';
import { Task } from './TaskCard';

export default function TaskListView({ tasks, onContextMenu }: { tasks: Task[], onContextMenu: (e: React.MouseEvent, id: string) => void }) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
         <p>No tasks found</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-card border border-white/[0.05] rounded-xl overflow-hidden">
       <table className="w-full text-left text-sm">
         <thead className="bg-white/[0.02] border-b border-white/[0.05] text-xs font-semibold text-muted-foreground uppercase tracking-wider">
           <tr>
             <th className="px-4 py-3 w-32">Key</th>
             <th className="px-4 py-3">Title</th>
             <th className="px-4 py-3 w-32">Status</th>
             <th className="px-4 py-3 w-32">Priority</th>
             <th className="px-4 py-3 w-32">Assignee</th>
           </tr>
         </thead>
         <tbody className="divide-y divide-white/[0.05]">
           {tasks.map(task => (
             <tr 
               key={task.id} 
               onContextMenu={(e) => onContextMenu(e, task.id)}
               className="hover:bg-white/[0.02] transition-colors cursor-pointer group"
             >
               <td className="px-4 py-3 font-mono text-muted-foreground text-xs">{task.key}</td>
               <td className="px-4 py-3 font-medium text-white">{task.title}</td>
               <td className="px-4 py-3">
                 <span className={clsx(
                   "text-[10px] font-bold px-2 py-0.5 rounded-full",
                   task.status === 'BACKLOG' && "bg-gray-500/20 text-gray-400",
                   task.status === 'TO DO' && "bg-blue-500/20 text-blue-400",
                   task.status === 'IN PROGRESS' && "bg-purple-500/20 text-purple-400",
                 )}>
                   {task.status}
                 </span>
               </td>
               <td className="px-4 py-3">
                 <span className={clsx(
                   "text-[10px] uppercase font-bold",
                   task.priority === 'High' && "text-red-500",
                   task.priority === 'Medium' && "text-amber-500",
                   task.priority === 'Low' && "text-blue-500",
                 )}>
                   {task.priority}
                 </span>
               </td>
               <td className="px-4 py-3">
                 <div className="flex -space-x-1">
                   {task.assignees.map((a, i) => (
                     <div key={i} className="w-6 h-6 rounded-full bg-accent border border-card flex items-center justify-center text-[8px] overflow-hidden">
                       {a.includes('http') ? <img src={a} alt="" className="w-full h-full object-cover" /> : a}
                     </div>
                   ))}
                 </div>
               </td>
             </tr>
           ))}
         </tbody>
       </table>
    </div>
  );
}
