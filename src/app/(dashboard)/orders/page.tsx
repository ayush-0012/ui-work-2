"use client";
import { clsx } from 'clsx';
import { CheckCircle2, X } from 'lucide-react';
import { useState } from 'react';
import Header from '../../components/Header';
import OrderDetails from '../../components/OrderDetails';
import OrderTable, { Order } from '../../components/OrderTable';
import RefundModal from '../../components/RefundModal';

const MOCK_ORDERS: Order[] = [
  { id: '1', orderId: '#ORD-90212', customer: { name: 'Jane Doe', email: 'jane.doe@example.com', avatar: 'JD' }, status: 'Success', date: 'Dec 12, 10:45 AM', amount: '$12,450.00' },
  { id: '2', orderId: '#ORD-90211', customer: { name: 'Marcus King', email: 'm.king@startup.io', avatar: 'MK' }, status: 'Pending', date: 'Dec 12, 10:42 AM', amount: '$850.00' },
  { id: '3', orderId: '#ORD-90209', customer: { name: 'Sarah Lane', email: 'sarah@lane.design', avatar: 'SL' }, status: 'Failed', date: 'Dec 11, 4:20 PM', amount: '$2,300.00' },
  { id: '4', orderId: '#ORD-90208', customer: { name: 'Robert White', email: 'white.r@gmail.com', avatar: 'RW' }, status: 'Success', date: 'Dec 11, 2:15 PM', amount: '$145.00' },
  { id: '5', orderId: '#ORD-90201', customer: { name: 'Emily Chen', email: 'emily.chen@tech.co', avatar: 'EC' }, status: 'Processing', date: 'Dec 10, 9:00 AM', amount: '$4,200.00' },
  { id: '6', orderId: '#ORD-90198', customer: { name: 'Michael Brown', email: 'm.brown@studio.io', avatar: 'MB' }, status: 'Success', date: 'Dec 09, 11:30 AM', amount: '$60.00' },
];

export default function OrdersPage() {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>('1');
  const [isRefundModalOpen, setIsRefundModalOpen] = useState(false);
  const [orders, setOrders] = useState(MOCK_ORDERS);
  const [showToast, setShowToast] = useState(false);
  const [checkedOrderIds, setCheckedOrderIds] = useState<Set<string>>(new Set());

  const [activeTab, setActiveTab] = useState('All Orders');

  // Filter logic
  const filteredOrders = orders.filter(order => {
    if (activeTab === 'All Orders') return true;
    if (activeTab === 'Completed') return order.status === 'Success'; // Map 'Completed' tab to 'Success' data status
    return order.status === activeTab;
  });

  const selectedOrder = orders.find(o => o.id === selectedOrderId) || null;

  const handleRefund = () => {
    setIsRefundModalOpen(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    
    // Update order status to Pending or Refunded
    setOrders(prev => prev.map(o => o.id === selectedOrderId ? { ...o, status: 'Pending' as const } : o));
  };
   
  const handleToggleCheck = (id: string) => {
    setCheckedOrderIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const currentList = filteredOrders; // Use filtered list for "Select All" logic if desired, or keep as is for absolute data

  const handleToggleAll = () => {
    // Select all currently visible filtered orders
    if (currentList.every(o => checkedOrderIds.has(o.id))) {
       const newSet = new Set(checkedOrderIds);
       currentList.forEach(o => newSet.delete(o.id));
       setCheckedOrderIds(newSet);
    } else {
       const newSet = new Set(checkedOrderIds);
       currentList.forEach(o => newSet.add(o.id));
       setCheckedOrderIds(newSet);
    }
  };

   return (
      <div className="flex flex-col h-full">
         <Header />
         <div className="flex-1 flex overflow-hidden relative">
            <div className={clsx(
                "flex-1 overflow-y-auto p-8 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
                selectedOrder ? "mr-[400px]" : "mr-0"
            )}>
               <div className="mb-6 flex justify-between items-end">
                 <div>
                    <h2 className="text-xl font-bold text-white mb-2">Orders</h2>
                    <p className="text-muted-foreground text-sm">Manage and fulfill your customer order records</p>
                 </div>
                 <div className="flex gap-2">
                    <button className="px-3 py-1.5 text-sm font-medium border border-white/10 rounded-lg text-white hover:bg-white/[0.05] transition-colors">
                      Export CSV
                    </button>
                    <button className="px-3 py-1.5 text-sm font-medium border border-white/10 rounded-lg text-white hover:bg-white/[0.05] transition-colors">
                      Filter
                    </button>
                 </div>
               </div>

               <div className="mb-6">
                 <div className="flex gap-6 border-b border-white/[0.05] w-full text-sm font-medium text-muted-foreground">
                   {['All Orders', 'Pending', 'Processing', 'Completed', 'Failed', 'Archived'].map(tab => (
                      <button 
                        key={tab} 
                        onClick={() => setActiveTab(tab)}
                        className={clsx(
                            "pb-3 border-b-2 transition-colors hover:text-white",
                            activeTab === tab ? "text-primary border-primary" : "border-transparent"
                        )}
                      >
                        {tab}
                      </button>
                   ))}
                 </div>
               </div>

               <OrderTable 
                 orders={filteredOrders} 
                 selectedOrderId={selectedOrderId || undefined} 
                 onSelectOrder={(o) => setSelectedOrderId(o.id === selectedOrderId ? null : o.id)} 
                 checkedOrderIds={checkedOrderIds}
                 onToggleCheck={handleToggleCheck}
                 onToggleAll={handleToggleAll}
               />
               <div className="text-xs text-muted-foreground mt-4 flex justify-between items-center">
                  <span>Showing 1-10 of 1,240 results</span>
                  <div className="flex gap-2">
                     <button className="px-2 py-1 rounded border border-white/10 hover:bg-white/[0.05] disabled:opacity-50">Previous</button>
                     <button className="px-2 py-1 rounded border border-white/10 hover:bg-white/[0.05] disabled:opacity-50">Next</button>
                  </div>
               </div>
            </div>
            
            <OrderDetails 
              order={selectedOrder} 
              onClose={() => setSelectedOrderId(null)} 
              onRefund={() => setIsRefundModalOpen(true)}
            />
         </div>

         <RefundModal 
           isOpen={isRefundModalOpen} 
           onClose={() => setIsRefundModalOpen(false)}
           onConfirm={handleRefund}
           orderId={selectedOrder?.orderId || ''}
           amount={selectedOrder?.amount || ''}
         />
         
         {/* Toast */}
         {showToast && (
            <div className="fixed bottom-6 right-6 z-[60] animate-in slide-in-from-bottom-5 fade-in duration-300">
              <div className="bg-[#151A23] border border-white/[0.05] rounded-xl shadow-2xl p-4 flex items-center gap-3 w-96">
                 <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
                    <CheckCircle2 size={16} />
                 </div>
                 <div className="flex-1">
                    <h4 className="text-sm font-medium text-white">Order Updated</h4>
                    <p className="text-xs text-muted-foreground">Order #{selectedOrder?.orderId} has been marked as refunded.</p>
                 </div>
                 <button onClick={() => setShowToast(false)} className="text-muted-foreground hover:text-white shrink-0">
                    <X size={16} />
                 </button>
              </div>
            </div>
         )}
      </div>
   );
}
