"use client";
import { MoreHorizontal, X } from 'lucide-react';
import { Order } from './OrderTable';

export default function OrderDetails({ order, onClose, onRefund }: { 
  order: Order | null, 
  onClose: () => void,
  onRefund: () => void
}) {
  if (!order) return null;

  return (
    <div className="w-[400px] bg-card border-l border-white/[0.05] flex flex-col fixed right-0 top-0 bottom-0 pt-0 z-50 shadow-2xl animate-in slide-in-from-right duration-300">
       {/* Header */}
       <div className="p-6 border-b border-white/[0.05]">
          {/* Top Bar for close/actions */}
         <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
               <h2 className="text-xl font-semibold text-white">{order.orderId}</h2>
               <span className="bg-emerald-500/10 text-emerald-500 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wide border border-emerald-500/20">PAID</span>
            </div>
            <button onClick={onClose} className="text-muted-foreground hover:text-white transition-colors">
               <X size={20} />
            </button>
         </div>
         <p className="text-xs text-muted-foreground mb-6 font-medium">CREATED DEC 12, 2023 AT 10:45 AM</p>
         
         <div className="flex gap-2">
           <button 
             onClick={onRefund}
             className="flex-1 bg-primary hover:bg-primary-hover text-white font-medium py-2 rounded-lg text-sm transition-colors shadow-lg shadow-primary/20"
           >
             Process Refund
           </button>
           <button className="p-2 border border-white/10 rounded-lg text-muted-foreground hover:text-white hover:bg-white/[0.05] transition-colors">
              <MoreHorizontal size={20} />
           </button>
         </div>
       </div>

       {/* Content Scroll Area */}
       <div className="flex-1 overflow-y-auto">
            {/* Customer */}
            <div className="p-6 border-b border-white/[0.05]">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Customer Details</h3>
                <div className="p-4 rounded-xl border border-white/[0.05] bg-white/[0.01]">
                    <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-sm font-bold text-white border border-white/10">
                        {order.customer.avatar}
                    </div>
                    <div>
                        <div className="font-medium text-white">{order.customer.name}</div>
                        <div className="text-xs text-muted-foreground">{order.customer.email}</div>
                    </div>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                    <div>
                        <div className="text-muted-foreground text-xs mb-1">Lifetime Value</div>
                        <div className="font-medium text-white">{order.amount}</div>
                    </div>
                    <div className="text-right">
                        <div className="text-muted-foreground text-xs mb-1">Customer Since</div>
                        <div className="font-medium text-white">Feb 2021</div>
                    </div>
                    </div>
                </div>
            </div>

            {/* Metadata */}
            <div className="p-6 border-b border-white/[0.05]">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Metadata JSON</h3>
                <div className="bg-black/40 rounded-xl p-4 font-mono text-xs text-blue-300 overflow-x-auto border border-white/[0.05] leading-relaxed">
                    <span className="text-white">{"{"}</span><br/>
                    &nbsp;&nbsp;&quot;id&quot;: <span className="text-emerald-400">&quot;{order.orderId.toLowerCase()}&quot;</span>,<br/>
                    &nbsp;&nbsp;&quot;status&quot;: <span className="text-emerald-400">&quot;success&quot;</span>,<br/>
                    &nbsp;&nbsp;&quot;currency&quot;: <span className="text-emerald-400">&quot;usd&quot;</span>,<br/>
                    &nbsp;&nbsp;&quot;customer&quot;: <span className="text-emerald-400">&quot;cus_N03a9vL&quot;</span>,<br/>
                    &nbsp;&nbsp;&quot;billing_details&quot;: <span className="text-white">{"{"}</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&quot;city&quot;: <span className="text-emerald-400">&quot;San Francisco&quot;</span>,<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&quot;country&quot;: <span className="text-emerald-400">&quot;US&quot;</span><br/>
                    &nbsp;&nbsp;<span className="text-white">{"}"}</span>,<br/>
                    &nbsp;&nbsp;&quot;risk_score&quot;: <span className="text-orange-400">12</span><br/>
                    <span className="text-white">{"}"}</span>
                </div>
            </div>
            
            {/* Timeline */}
            <div className="p-6 pb-20">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Timeline</h3>
                <div className="flex flex-col gap-6 relative pl-2">
                    <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/[0.05]"></div>
                    
                    <div className="flex gap-4 relative z-10">
                        <div className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center mt-0.5 ring-4 ring-card">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                        </div>
                        <div>
                        <p className="text-sm font-medium text-white">Payment Succeeded</p>
                        <p className="text-xs text-muted-foreground">Dec 12, 10:45 AM</p>
                        </div>
                    </div>

                    <div className="flex gap-4 relative z-10">
                        <div className="w-4 h-4 rounded-full bg-blue-500/20 flex items-center justify-center mt-0.5 ring-4 ring-card">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        </div>
                        <div>
                        <p className="text-sm font-medium text-white">Transaction Authorized</p>
                        <p className="text-xs text-muted-foreground">Dec 12, 10:44 AM</p>
                        </div>
                    </div>
                </div>
            </div>
       </div>
    </div>
  );
}
