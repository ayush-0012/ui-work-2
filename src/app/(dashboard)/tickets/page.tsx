"use client";
import { Bell, Search } from 'lucide-react';
import { useState } from 'react';
import ChatInterface from '../../components/support/ChatInterface';
import CustomerContext from '../../components/support/CustomerContext';
import TicketQueue from '../../components/support/TicketQueue';
import { Message, Ticket } from '../../components/support/types';

const MOCK_TICKETS: Ticket[] = [
  {
    id: '1',
    ticketId: '#4920',
    subject: 'Login Issue - System Crash',
    preview: 'I cannot access my dashboard, getting 502 error repeatedly when I try to...',
    status: 'Open',
    priority: 'High',
    sentiment: 'Frustrated',
    type: 'Technical',
    tags: ['Technical'],
    lastActive: '2m',
    customer: {
      name: 'John Doe',
      company: 'Acme Corp.',
      avatar: 'https://i.pravatar.cc/150?img=11',
      plan: 'Enterprise',
      ltv: '$12,450',
      churnRisk: 78
    },
    messages: [
      { id: 'm1', sender: 'Customer', text: "I've been trying to export my data for an hour and it keeps crashing. This is really frustrating because I have a meeting in 30 mins and I need these reports immediately.", timestamp: '10:23 AM', avatar: 'https://i.pravatar.cc/150?img=11' },
      { id: 'm2', sender: 'AI', text: "I understand this is urgent, John. I'm assigning this to a senior support agent right now. Please hold on.", timestamp: '10:24 AM' },
      { id: 'm3', sender: 'Customer', text: "Please hurry. I'm on Chrome v102 if that helps.", timestamp: '10:25 AM', avatar: 'https://i.pravatar.cc/150?img=11' }
    ],
    aiDraft: "I'm sorry to hear about the trouble with the export tool, John. Since you mentioned you are on Chrome v102, could you try clearing your cache quickly? I'm checking our server logs for your account right now."
  },
  {
    id: '2',
    ticketId: '#4919',
    subject: 'Feature Request: Dark Mode',
    preview: 'It would be great if we could have a native dark mode for the reporting tool...',
    status: 'Open',
    priority: 'Low',
    sentiment: 'Happy',
    type: 'Feature Request',
    tags: ['UI/UX'],
    lastActive: '15m',
    customer: {
      name: 'Sarah Smith',
      company: 'Design Co.',
      avatar: 'https://i.pravatar.cc/150?img=5',
      plan: 'Pro',
      ltv: '$4,200',
      churnRisk: 12
    },
    messages: [
      { id: 'm1', sender: 'Customer', text: "Hi! I love the new dashboard layout. Just wondering if Dark Mode is on the roadmap?", timestamp: '09:15 AM', avatar: 'https://i.pravatar.cc/150?img=5' }
    ],
    aiDraft: "Thanks for the positive feedback, Sarah! Yes, Dark Mode is actually currently in beta. I can enable it for your account if you'd like to test it out?"
  },
  {
    id: '3',
    ticketId: '#4915',
    subject: 'Billing Inquiry - May Invoice',
    preview: 'Can you explain the extra charge on line item 4? I don\'t recall adding...',
    status: 'Pending',
    priority: 'Medium',
    sentiment: 'Neutral',
    type: 'Billing',
    tags: ['Finance'],
    lastActive: '1h',
    customer: {
      name: 'Mike Johnson',
      company: 'TechStart',
      avatar: 'https://i.pravatar.cc/150?img=3',
      plan: 'Starter',
      ltv: '$850',
      churnRisk: 45
    },
    messages: [
      { id: 'm1', sender: 'Customer', text: "Can you explain the extra charge on line item 4?", timestamp: 'Yesterday', avatar: 'https://i.pravatar.cc/150?img=3' },
      { id: 'm2', sender: 'Agent', text: "Hi Mike, let me pull up your invoice to check.", timestamp: 'Yesterday' },
      { id: 'm3', sender: 'Customer', text: "Thanks, standing by.", timestamp: 'Yesterday', avatar: 'https://i.pravatar.cc/150?img=3' }
    ]
  }
];

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>(MOCK_TICKETS);
  const [selectedTicketId, setSelectedTicketId] = useState<string>('1');

  const selectedTicket = tickets.find(t => t.id === selectedTicketId) || tickets[0];

  const handleSendMessage = (text: string) => {
    const newMessage: Message = {
      id: Math.random().toString(),
      sender: 'Agent',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setTickets(prev => prev.map(t => {
      if (t.id === selectedTicketId) {
        return {
          ...t,
          messages: [...t.messages, newMessage],
          aiDraft: undefined // Clear draft after sending
        };
      }
      return t;
    }));
  };

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* Top Header - Global Search & Nav */}
      <header className="h-14 border-b border-white/[0.05] bg-[#0B0E14] flex items-center justify-between px-4 shrink-0">
         <div className="flex items-center gap-4">
            <h1 className="text-sm font-bold text-white tracking-wide">Agent Console <span className="text-muted-foreground font-normal ml-2 text-xs bg-white/5 px-1.5 py-0.5 rounded">v2.4.0</span></h1>
         </div>
         <div className="flex items-center gap-4">
            <div className="relative">
               <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
               <input 
                 type="text" 
                 placeholder="Search tickets (CMD+K)" 
                 className="bg-[#151A23] border border-white/10 rounded-lg pl-9 pr-4 py-1.5 text-xs text-white placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary w-64"
               />
            </div>
            <div className="flex items-center gap-3 border-l border-white/10 pl-4">
               <button className="text-muted-foreground hover:text-white relative">
                 <Bell size={16} />
                 <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full border border-background"></span>
               </button>
               <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-200 to-amber-500 flex items-center justify-center text-amber-900 font-bold text-xs">
                  JD
               </div>
            </div>
         </div>
      </header>
      
      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        <TicketQueue 
          tickets={tickets} 
          selectedId={selectedTicketId} 
          onSelect={setSelectedTicketId} 
        />
        
        <ChatInterface 
          ticket={selectedTicket} 
          onSendMessage={handleSendMessage} 
        />
        
        <CustomerContext ticket={selectedTicket} />
      </div>
    </div>
  );
}
