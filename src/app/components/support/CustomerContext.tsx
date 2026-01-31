"use client";
import { AlertTriangle, FileText } from 'lucide-react';
import { Ticket } from './types';

export default function CustomerContext({ ticket }: { ticket: Ticket | null }) {
  if (!ticket) return null;

  const customer = ticket.customer;

  return (
    <div className="w-[300px] bg-background border-l border-white/[0.05] flex flex-col h-full overflow-y-auto">
       {/* Customer Insight */}
       <div className="p-6 border-b border-white/[0.05]">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Customer Insight</h3>
          <div className="bg-card border border-white/[0.05] rounded-xl p-4">
             <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-[#ECCEAE] flex items-center justify-center overflow-hidden border border-white/10">
                      <img src={customer.avatar} alt="" className="w-full h-full object-cover" />
                   </div>
                   <div>
                      <h4 className="text-sm font-semibold text-white">{customer.name}</h4>
                      <p className="text-xs text-muted-foreground">{customer.company}</p>
                   </div>
                </div>
                <button className="text-blue-500 text-xs font-medium hover:text-blue-400">
                   View CRM
                </button>
             </div>
             
             <div className="flex gap-2">
                <div className="flex-1 bg-white/[0.03] rounded-lg p-2">
                   <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">Plan</div>
                   <div className="text-sm font-semibold text-white">{customer.plan}</div>
                </div>
                <div className="flex-1 bg-white/[0.03] rounded-lg p-2">
                   <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">LTV</div>
                   <div className="text-sm font-semibold text-white">{customer.ltv}</div>
                </div>
             </div>
          </div>
       </div>

       {/* Churn Risk */}
       <div className="p-6 border-b border-white/[0.05]">
          <div className="flex items-center justify-between mb-4">
             <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Churn Risk</h3>
             <span className="bg-red-500/10 text-red-500 text-[10px] font-bold px-1.5 py-0.5 rounded border border-red-500/20 uppercase">High Risk</span>
          </div>
          <div className="bg-card border border-white/[0.05] rounded-xl p-4 relative overflow-hidden">
             
             <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold text-white">{customer.churnRisk}%</span>
                <span className="text-xs text-red-500 font-medium">+12%</span>
             </div>
             
             <p className="text-xs text-muted-foreground leading-relaxed mb-4">
               Detected recurring frustration keywords (&quot;crashing&quot;, &quot;urgent&quot;) and rapid follow-up messages.
             </p>
             
             <div className="h-1.5 w-full bg-white/[0.1] rounded-full overflow-hidden mb-4">
               <div className="h-full bg-gradient-to-r from-orange-500 to-red-600 w-[78%] rounded-full"></div>
             </div>
             
             <button className="w-full py-2 bg-white/[0.05] hover:bg-white/[0.1] text-red-400 hover:text-red-300 text-xs font-medium rounded-lg border border-red-500/20 transition-colors">
               Escalate to Manager
             </button>
          </div>
       </div>

       {/* Relevant Articles */}
       <div className="p-6 border-b border-white/[0.05]">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Relevant Articles</h3>
          <div className="flex flex-col gap-2">
             <div className="bg-blue-500/[0.05] border border-blue-500/10 rounded-lg p-3 hover:bg-blue-500/[0.1] transition-colors cursor-pointer group">
                <div className="flex items-start gap-3">
                   <FileText size={16} className="text-blue-500 mt-0.5" />
                   <div>
                      <h5 className="text-sm font-medium text-blue-100 group-hover:text-blue-50 mb-1">Troubleshooting Export Crashes</h5>
                      <p className="text-[10px] text-blue-300/70">Updated 2 days ago • 3 min read</p>
                   </div>
                </div>
             </div>
             <div className="bg-card border border-white/[0.05] rounded-lg p-3 hover:bg-white/[0.03] transition-colors cursor-pointer">
                <div className="flex items-start gap-3">
                   <FileText size={16} className="text-muted-foreground mt-0.5" />
                   <div>
                      <h5 className="text-sm font-medium text-gray-300 mb-1">Browser Compatibility List</h5>
                      <p className="text-[10px] text-muted-foreground">Updated 1 week ago • 1 min read</p>
                   </div>
                </div>
             </div>
          </div>
       </div>

       {/* Incident */}
       <div className="p-6">
          <div className="bg-background border border-amber-500/20 rounded-xl p-3 flex items-start gap-3">
             <div className="bg-amber-500/10 p-1.5 rounded-lg text-amber-500 mt-0.5 animate-pulse">
                <AlertTriangle size={14} />
             </div>
             <div>
                <div className="text-sm font-medium text-amber-500 mb-0.5">Incident #992: Export API Timeout</div>
                <div className="text-[10px] text-amber-500/70">Ongoing Incident • engineers investigating</div>
             </div>
          </div>
       </div>

    </div>
  );
}
