"use client";
import { clsx } from 'clsx';
import { MoreHorizontal } from 'lucide-react';
import Checkbox from './Checkbox';

export type OrderStatus = 'Success' | 'Pending' | 'Failed' | 'Archived' | 'Processing';

export interface Order {
  id: string;
  orderId: string;
  customer: {
    name: string;
    email: string;
    avatar: string; // initials or url
  };
  status: OrderStatus;
  date: string;
  amount: string;
}

const getStatusBadge = (status: OrderStatus) => {
  const baseStyles = "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium";
  const dotStyles = "w-1.5 h-1.5 rounded-full";
  
  switch (status) {
    case 'Success':
      return (
        <span className={clsx(baseStyles, "bg-emerald-500/10 text-emerald-500")}>
          <div className={clsx(dotStyles, "bg-current")} /> 
          Success
        </span>
      );
    case 'Pending':
      return (
        <span className={clsx(baseStyles, "bg-amber-500/10 text-amber-500")}>
          <div className={clsx(dotStyles, "bg-current")} /> 
          Pending
        </span>
      );
    case 'Processing':
        return (
          <span className={clsx(baseStyles, "bg-blue-500/10 text-blue-500")}>
            <div className={clsx(dotStyles, "bg-current")} /> 
            Processing
          </span>
        );
    case 'Failed':
      return (
        <span className={clsx(baseStyles, "bg-red-500/10 text-red-500")}>
          <div className={clsx(dotStyles, "bg-current")} /> 
          Failed
        </span>
      );
    default:
      return (
        <span className={clsx(baseStyles, "bg-white/10 text-white")}>
          {status}
        </span>
      );
  }
};

export default function OrderTable({ 
  orders, 
  onSelectOrder, 
  selectedOrderId,
  checkedOrderIds,
  onToggleCheck,
  onToggleAll
}: { 
  orders: Order[], 
  onSelectOrder: (order: Order) => void,
  selectedOrderId?: string,
  checkedOrderIds: Set<string>,
  onToggleCheck: (id: string) => void,
  onToggleAll: () => void
}) {
  const allChecked = orders.length > 0 && orders.every(order => checkedOrderIds.has(order.id));
  const isIndeterminate = checkedOrderIds.size > 0 && !allChecked;

  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/[0.05] bg-card">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-xs font-semibold text-muted-foreground uppercase tracking-wider border-b border-white/[0.05] bg-white/[0.01]">
             <th className="p-4 w-14 text-center">
               <Checkbox 
                 checked={allChecked}
                 indeterminate={isIndeterminate}
                 onChange={onToggleAll}
               />
             </th>
             <th className="p-4 font-semibold">Order ID</th>
             <th className="p-4 font-semibold">Customer</th>
             <th className="p-4 font-semibold">Date</th>
             <th className="p-4 font-semibold">Amount</th>
             <th className="p-4 font-semibold">Status</th>
             <th className="p-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {orders.map((order) => {
            const isSelected = order.id === selectedOrderId;
            return (
              <tr 
                key={order.id} 
                onClick={() => onSelectOrder(order)}
                className={clsx(
                  "group border-b border-white/[0.02] transition-colors cursor-pointer",
                  isSelected ? "bg-primary/5" : "hover:bg-white/[0.02]"
                )}
              >
                  <td className="p-4 text-center" onClick={(e) => e.stopPropagation()}>
                    <Checkbox 
                      checked={checkedOrderIds.has(order.id)}
                      onChange={() => onToggleCheck(order.id)}
                    />
                  </td>
                  <td className="p-4 font-medium text-white">{order.orderId}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-xs font-bold text-white border border-white/10 shrink-0">
                         {order.customer.avatar}
                       </div>
                       <div>
                         <p className="font-medium text-white">{order.customer.name}</p>
                         <p className="text-xs text-muted-foreground">{order.customer.email}</p>
                       </div>
                    </div>
                  </td>
                  <td className="p-4 text-muted-foreground font-medium">{order.date}</td>
                  <td className="p-4 font-medium text-white">{order.amount}</td>
                  <td className="p-4">{getStatusBadge(order.status)}</td>
                  <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <button className="p-2 hover:bg-white/[0.05] rounded-lg text-muted-foreground hover:text-white transition-colors">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
