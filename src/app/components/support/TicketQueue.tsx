"use client";
import { clsx } from 'clsx';
import { AlertCircle, Frown, Meh, Smile } from 'lucide-react';
import { Priority, Sentiment, Ticket } from './types';

const PriorityBadge = ({ priority }: { priority: Priority }) => {
  const styles = {
    High: "bg-red-500/10 text-red-500 border-red-500/20",
    Medium: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    Low: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  };
  return (
    <span className={clsx("text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider", styles[priority])}>
      {priority}
    </span>
  );
};

const SentimentIcon = ({ sentiment }: { sentiment: Sentiment }) => {
  switch (sentiment) {
    case 'Frustrated': return <Frown size={14} className="text-red-400" />;
    case 'Happy': return <Smile size={14} className="text-emerald-400" />;
    case 'Angry': return <AlertCircle size={14} className="text-red-500" />;
    default: return <Meh size={14} className="text-muted-foreground" />;
  }
};

export default function TicketQueue({ tickets, selectedId, onSelect }: { 
  tickets: Ticket[], 
  selectedId: string, 
  onSelect: (id: string) => void 
}) {
  return (
    <div className="w-[320px] bg-background border-r border-white/[0.05] flex flex-col h-full">
      <div className="p-4 border-b border-white/[0.05] flex justify-between items-center">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">My Queue ({tickets.length})</h3>
        <button className="text-muted-foreground hover:text-white">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="21" y1="10" x2="3" y2="10"></line><line x1="21" y1="6" x2="3" y2="6"></line><line x1="21" y1="14" x2="3" y2="14"></line><line x1="21" y1="18" x2="3" y2="18"></line></svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
         {tickets.map(ticket => (
           <div 
             key={ticket.id}
             onClick={() => onSelect(ticket.id)}
             className={clsx(
               "p-4 border-b border-white/[0.05] hover:bg-white/[0.02] cursor-pointer transition-colors group relative",
               selectedId === ticket.id && "bg-blue-500/[0.08] hover:bg-blue-500/[0.1] border-l-2 border-l-blue-500"
             )}
           >
             <div className="flex justify-between items-start mb-2">
               <div className="flex items-center gap-2">
                  <PriorityBadge priority={ticket.priority} />
                  <span className="text-xs font-mono text-muted-foreground">{ticket.ticketId}</span>
               </div>
               <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                 {ticket.lastActive}
               </span>
             </div>

             <div className="flex items-start gap-3 mb-2">
               <div className="w-8 h-8 rounded-full bg-accent border border-white/10 flex items-center justify-center overflow-hidden shrink-0 mt-0.5">
                  <img src={ticket.customer.avatar} alt="" className="w-full h-full object-cover" />
               </div>
               <div>
                  <h4 className={clsx("text-sm font-medium mb-0.5 leading-snug", selectedId === ticket.id ? "text-white" : "text-gray-200")}>
                    {ticket.subject}
                  </h4>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {ticket.preview}
                  </p>
               </div>
             </div>

             <div className="flex items-center justify-between mt-3">
               <div className="flex items-center gap-2 text-[10px] font-medium">
                  {ticket.sentiment && (
                    <div className={clsx("flex items-center gap-1 px-1.5 py-0.5 rounded", {
                       'bg-red-500/10 text-red-400': ticket.sentiment === 'Frustrated' || ticket.sentiment === 'Angry',
                       'bg-emerald-500/10 text-emerald-400': ticket.sentiment === 'Happy',
                       'bg-white/5 text-muted-foreground': ticket.sentiment === 'Neutral'
                    })}>
                       <SentimentIcon sentiment={ticket.sentiment} />
                       <span className="uppercase">{ticket.sentiment}</span>
                    </div>
                  )}
               </div>
               <div className="flex items-center gap-1">
                 {ticket.tags.map(tag => (
                   <span key={tag} className="text-[10px] bg-white/5 text-muted-foreground px-1.5 py-0.5 rounded border border-white/5">
                     {tag}
                   </span>
                 ))}
               </div>
             </div>
           </div>
         ))}
      </div>
    </div>
  );
}
