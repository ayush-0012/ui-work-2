"use client";
import { clsx } from 'clsx';
import { BarChart2, ChevronRight, LayoutDashboard, LayoutGrid, PanelLeft, Rocket, Settings, ShoppingCart, Ticket, Users } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { label: 'Active Board', icon: LayoutGrid, href: '/board' },
  { label: 'Tickets', icon: Ticket, href: '/tickets' },
  { label: 'Orders', icon: ShoppingCart, href: '/orders' },
  { label: 'Users', icon: Users, href: '/users' },
];

const supportItems = [
  { label: 'Tickets', icon: Ticket, href: '/tickets', badge: 12 },
  { label: 'Analytics', icon: BarChart2, href: '/analytics' },
];

interface SidebarProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
}

export default function Sidebar({ isCollapsed, toggleSidebar }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div 
      className={clsx(
        "h-screen bg-card border-r border-border flex flex-col fixed left-0 top-0 z-50 transition-all duration-300 ease-in-out",
        isCollapsed ? "w-[80px]" : "w-[280px]"
      )}
    >
      {/* Brand */}
      <div className={clsx(
        "flex items-center border-b border-white/[0.05] relative transition-all",
        isCollapsed ? "flex-col justify-center gap-2 py-4 h-[100px]" : "p-6 h-[88px]"
      )}>
        <div className={clsx("flex items-center gap-3", isCollapsed && "justify-center")}>
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shrink-0">
            <Rocket size={18} fill="currentColor" />
          </div>
          {!isCollapsed && (
            <div className="overflow-hidden whitespace-nowrap animate-in fade-in duration-300">
              <h2 className="font-semibold text-sm tracking-wide text-white">Operations</h2>
              <p className="text-xs text-muted-foreground">ENTERPRISE V1.2</p>
            </div>
          )}
        </div>

        {/* Toggle Button */}
        <button 
          onClick={toggleSidebar}
          className={clsx(
            "text-muted-foreground hover:text-white transition-colors p-1.5 hover:bg-white/5 rounded-md",
            !isCollapsed && "absolute right-4 top-7"
          )}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <PanelLeft size={18} />}
        </button>
      </div>

      {/* Menu */}
      <div className="flex-1 py-6 flex flex-col gap-8 overflow-y-auto overflow-x-hidden">
        <div>
          {!isCollapsed && (
            <h3 className="px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 animate-in fade-in">
              Main Menu
            </h3>
          )}
          <nav className={clsx("flex flex-col gap-1", isCollapsed ? "px-2" : "px-3")}>
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link 
                  key={item.href} 
                  href={item.href}
                  title={isCollapsed ? item.label : undefined}
                  className={clsx(
                    "flex items-center gap-3 rounded-lg text-sm font-medium transition-colors relative group",
                     isCollapsed ? "justify-center p-3" : "px-3 py-2.5",
                    isActive 
                      ? "text-primary bg-primary/10" 
                      : "text-muted-foreground hover:bg-accent hover:text-white"
                  )}
                >
                  <item.icon size={16} />
                  {!isCollapsed && <span className="whitespace-nowrap">{item.label}</span>}
                  
                  {/* Tooltip for collapsed state */}
                  {isCollapsed && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 border border-white/10 shadow-xl translate-x-1 group-hover:translate-x-0 transition-all">
                      {item.label}
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div>
          {!isCollapsed && (
             <h3 className="px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 animate-in fade-in">
               Support
             </h3>
          )}
          <nav className={clsx("flex flex-col gap-1", isCollapsed ? "px-2" : "px-3")}>
            {supportItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link 
                  key={item.href} 
                  href={item.href}
                  title={isCollapsed ? item.label : undefined}
                  className={clsx(
                    "flex items-center gap-3 rounded-lg text-sm font-medium transition-colors relative group",
                    isCollapsed ? "justify-center p-3" : "px-3 py-2.5 justify-between",
                    isActive 
                      ? "text-primary bg-primary/10" 
                      : "text-muted-foreground hover:bg-accent hover:text-white"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={20} />
                    {!isCollapsed && <span className="whitespace-nowrap">{item.label}</span>}
                  </div>
                  {!isCollapsed && item.badge && (
                    <span className="bg-primary text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                      {item.badge}
                    </span>
                  )}
                  {isCollapsed && item.badge && (
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Footer / Settings */}
      <div className={clsx("border-t border-white/[0.05]", isCollapsed ? "p-2" : "p-4")}>
        <Link 
          href="/settings"
          title={isCollapsed ? "Settings" : undefined}
          className={clsx(
            "flex items-center gap-3 rounded-lg text-sm font-medium text-muted-foreground hover:bg-accent hover:text-white transition-colors mb-4",
            isCollapsed ? "justify-center p-3" : "px-3 py-2"
          )}
        >
          <Settings size={20} />
          {!isCollapsed && <span>Settings</span>}
        </Link>
        
        <div className={clsx(
          "flex items-center gap-3 bg-white/[0.03] rounded-xl border border-white/[0.05]",
          isCollapsed ? "justify-center p-2" : "p-3"
        )}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 flex items-center justify-center text-xs font-bold text-black shrink-0">
            AR
          </div>
          {!isCollapsed && (
            <div className="flex-1 overflow-hidden animate-in fade-in">
              <h4 className="text-sm font-medium truncate text-white">Alex Rivera</h4>
              <p className="text-xs text-muted-foreground truncate">Admin Access</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
