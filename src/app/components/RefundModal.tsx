"use client";
import { AlertTriangle, Loader2 } from 'lucide-react';
import { useState } from 'react';

export default function RefundModal({ isOpen, onClose, onConfirm, orderId, amount }: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  orderId: string;
  amount: string;
}) {
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate api
    setLoading(false);
    onConfirm();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-[#151A23] border border-white/[0.05] rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
         {/* Header */}
         <div className="p-6 pb-0">
           <div className="flex items-center gap-3 mb-4">
             <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500">
               <AlertTriangle size={20} />
             </div>
             <h2 className="text-xl font-semibold text-white">Confirm Refund</h2>
           </div>
           
           <p className="text-sm text-muted-foreground leading-relaxed mb-6">
             You are about to issue a full refund for <span className="font-semibold text-white">Order {orderId}</span>. 
             This action will reverse the payment of <span className="font-semibold text-white">{amount}</span> to the customer&apos;s original payment method. 
             This cannot be undone.
           </p>

           <div className="mb-2">
             <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">Reason for Refund</label>
             <textarea 
               className="w-full h-24 bg-white/[0.03] border border-white/[0.05] rounded-lg p-3 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all resize-none"
               placeholder="e.g. Customer changed mind, Defective product..."
             ></textarea>
           </div>
         </div>

         {/* Footer */}
         <div className="p-6 flex justify-end gap-3 bg-white/[0.01]">
           <button 
             onClick={onClose}
             className="px-4 py-2 text-sm font-medium text-white hover:bg-white/[0.05] rounded-lg transition-colors"
           >
             Cancel
           </button>
           <button 
             onClick={handleConfirm}
             disabled={loading}
             className="px-4 py-2 text-sm font-medium bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors flex items-center gap-2 shadow-lg shadow-primary/20"
           >
             {loading && <Loader2 size={16} className="animate-spin" />}
             Confirm Refund
           </button>
         </div>
      </div>
    </div>
  );
}
