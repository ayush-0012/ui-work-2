"use client";
import { Loader2, X } from 'lucide-react';
import React, { useState } from 'react';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (title: string) => void;
  status: string;
}

export default function CreateTaskModal({ isOpen, onClose, onSubmit, status }: CreateTaskModalProps) {
  const [title, setTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 600)); // Simulate delay
    setIsLoading(false);
    onSubmit(title);
    setTitle('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-sm bg-card border border-white/[0.05] rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="p-4 border-b border-white/[0.05] flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white">New Issue in {status}</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-white">
            <X size={16} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4">
          <div className="mb-4">
             <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
               Issue Title
             </label>
             <input 
               autoFocus
               type="text" 
               value={title}
               onChange={(e) => setTitle(e.target.value)}
               placeholder="What needs to be done?" 
               className="w-full bg-white/[0.03] border border-white/[0.05] rounded-lg px-3 py-2 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
             />
          </div>
          
          <div className="flex justify-end gap-2">
            <button 
               type="button" 
               onClick={onClose}
               className="px-3 py-1.5 text-xs font-medium text-white hover:bg-white/[0.05] rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button 
               type="submit" 
               disabled={isLoading || !title.trim()}
               className="px-3 py-1.5 text-xs font-medium bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors flex items-center gap-1.5 disabled:opacity-50"
            >
               {isLoading && <Loader2 size={12} className="animate-spin" />}
               Create Issue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
