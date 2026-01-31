"use client";
import { ArrowRight, Copy, Pencil, Trash2 } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface ContextMenuProps {
  x: number;
  y: number;
  taskId: string;
  onClose: () => void;
  onDelete: (id: string) => void;
}

export default function ContextMenu({ x, y, taskId, onClose, onDelete }: ContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  // Adjust position if close to edge (simple version)
  const style = {
    top: y,
    left: x,
  };

  return (
    <div 
      ref={menuRef}
      style={style}
      className="fixed z-50 w-48 bg-[#1E293B] border border-white/10 rounded-lg shadow-xl text-sm overflow-hidden animate-in fade-in zoom-in-95 duration-100"
    >
      <div className="p-1">
        <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Actions
        </div>
        
        <button className="w-full flex items-center gap-2 px-3 py-2 text-white hover:bg-primary/20 hover:text-primary transition-colors text-left rounded-md">
          <Pencil size={14} />
          Edit Issue
        </button>
        <button className="w-full flex items-center gap-2 px-3 py-2 text-white hover:bg-primary/20 hover:text-primary transition-colors text-left rounded-md">
          <Copy size={14} />
          Duplicate
        </button>
        <button className="w-full flex items-center justify-between px-3 py-2 text-white hover:bg-primary/20 hover:text-primary transition-colors text-left rounded-md group">
          <div className="flex items-center gap-2">
             <ArrowRight size={14} />
             Move to Sprint
          </div>
        </button>
        
        <div className="h-px bg-white/10 my-1"></div>
        
        <button 
          onClick={() => {
            onDelete(taskId);
            onClose();
          }}
          className="w-full flex items-center gap-2 px-3 py-2 text-red-500 hover:bg-red-500/10 transition-colors text-left rounded-md"
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </div>
  );
}
