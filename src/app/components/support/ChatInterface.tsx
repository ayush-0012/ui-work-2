"use client";
import { clsx } from 'clsx';
import { Bot, CheckCircle2, MoreHorizontal, Paperclip, Send, Smile, Sparkles } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { Ticket } from './types';

export default function ChatInterface({ ticket, onSendMessage }: { ticket: Ticket, onSendMessage: (text: string) => void }) {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [ticket.messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText('');
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#11141B]"> {/* Slightly different dark for chat area */}
       {/* Header */}
       <div className="h-16 px-6 border-b border-white/[0.05] flex items-center justify-between bg-background">
          <div>
            <div className="flex items-center gap-3 mb-1">
               <h2 className="text-lg font-bold text-white">Ticket {ticket.ticketId}</h2>
               <span className="bg-white/5 text-muted-foreground text-xs px-2 py-0.5 rounded border border-white/5">{ticket.type}</span>
               <span className="bg-emerald-500/10 text-emerald-500 text-xs px-2 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
                 <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                 {ticket.status}
               </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
             <button className="h-8 w-8 rounded-full hover:bg-white/5 flex items-center justify-center text-muted-foreground transition-colors">
                <CheckCircle2 size={18} />
             </button>
             <button className="h-8 w-8 rounded-full hover:bg-white/5 flex items-center justify-center text-muted-foreground transition-colors">
                <MoreHorizontal size={18} />
             </button>
          </div>
       </div>

       {/* Messages */}
       <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {ticket.messages.map((msg) => (
            <div 
              key={msg.id} 
              className={clsx(
                "flex gap-4 max-w-[85%]",
                msg.sender === 'Agent' ? "ml-auto flex-row-reverse" : ""
              )}
            >
               {msg.sender !== 'Agent' && (
                 <div className={clsx(
                   "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border border-white/10 overflow-hidden",
                   msg.sender === 'AI' ? "bg-indigo-500/20 text-indigo-400" : "bg-accent"
                 )}>
                    {msg.sender === 'AI' ? <Bot size={16} /> : <img src={msg.avatar} alt="" className="w-full h-full object-cover" />}
                 </div>
               )}
               
               <div className={clsx(
                  "flex flex-col gap-1",
                  msg.sender === 'Agent' ? "items-end" : "items-start"
               )}>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                     <span className="font-medium text-gray-300">{msg.sender === 'Agent' ? 'You' : msg.sender === 'AI' ? 'AI Assistant' : ticket.customer.name}</span>
                     <span>{msg.timestamp}</span>
                  </div>
                  
                  <div className={clsx(
                    "px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap shadow-sm",
                    msg.sender === 'Agent' 
                      ? "bg-primary text-white rounded-tr-sm" 
                      : msg.sender === 'AI'
                      ? "bg-indigo-500/10 text-indigo-100 border border-indigo-500/20 rounded-tl-sm"
                      : "bg-[#1E232F] text-gray-200 border border-white/[0.05] rounded-tl-sm"
                  )}>
                    {msg.text}
                  </div>
               </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
       </div>

       {/* AI Draft & Input */}
       <div className="p-6 pt-0">
          {ticket.aiDraft && (
            <div className="mb-4 bg-gradient-to-r from-indigo-900/20 to-purple-900/20 border border-indigo-500/20 rounded-xl p-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
               <div className="flex items-center gap-2 mb-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
                  <Sparkles size={12} />
                  <span>AI Draft</span>
               </div>
               <p className="text-sm text-indigo-100/90 leading-relaxed mb-4">
                 {ticket.aiDraft}
               </p>
               <div className="flex items-center gap-2">
                 <button 
                   onClick={() => setInputText(ticket.aiDraft || '')}
                   className="px-3 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-medium rounded-lg transition-colors"
                 >
                   Use Draft
                 </button>
                 <button className="px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 text-xs font-medium rounded-lg transition-colors border border-indigo-500/20">
                   Regenerate
                 </button>
                 <span className="text-[10px] text-indigo-500/50 ml-auto">cmd + j</span>
               </div>
            </div>
          )}

          <form onSubmit={handleSend} className="bg-background border border-white/[0.1] rounded-xl overflow-hidden shadow-lg focus-within:ring-1 focus-within:ring-primary/50 transition-all">
             {/* Toolbar */}
             <div className="px-3 py-2 border-b border-white/[0.05] flex items-center gap-1 bg-white/[0.01]">
                <button type="button" className="p-1.5 text-muted-foreground hover:text-white rounded hover:bg-white/5 transition-colors">
                  <span className="font-bold text-xs">B</span>
                </button>
                <button type="button" className="p-1.5 text-muted-foreground hover:text-white rounded hover:bg-white/5 transition-colors">
                  <span className="italic text-xs">I</span>
                </button>
                <div className="w-px h-4 bg-white/10 mx-1"></div>
                <button type="button" className="p-1.5 text-muted-foreground hover:text-white rounded hover:bg-white/5 transition-colors">
                  <Paperclip size={14} />
                </button>
                <button type="button" className="p-1.5 text-muted-foreground hover:text-white rounded hover:bg-white/5 transition-colors">
                   <Smile size={14} />
                </button>
             </div>
             
             <textarea 
               value={inputText}
               onChange={(e) => setInputText(e.target.value)}
               onKeyDown={(e) => {
                 if (e.key === 'Enter' && !e.shiftKey) {
                   e.preventDefault();
                   handleSend(e);
                 }
               }}
               placeholder="Write a reply..."
               className="w-full bg-transparent border-none p-3 text-sm text-white placeholder:text-muted-foreground focus:outline-none min-h-[80px] resize-none"
             />
             
             <div className="px-3 py-2 flex justify-between items-center bg-white/[0.01]">
                <div className="flex items-center gap-2">
                   <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                   <span className="text-[10px] text-muted-foreground">Agent Visible</span>
                </div>
                <button 
                  type="submit" 
                  disabled={!inputText.trim()}
                  className="bg-primary hover:bg-primary-hover text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Send Reply
                  <Send size={12} />
                </button>
             </div>
          </form>
       </div>
    </div>
  );
}
