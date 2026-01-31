export type Sentiment = 'Frustrated' | 'Happy' | 'Neutral' | 'Angry';
export type TicketStatus = 'Open' | 'Resolved' | 'Pending';
export type Priority = 'High' | 'Medium' | 'Low';

export interface Message {
  id: string;
  sender: 'Customer' | 'Agent' | 'AI' | 'System';
  text: string;
  timestamp: string;
  avatar?: string;
}

export interface Customer {
  name: string;
  company: string;
  avatar: string; // url or initials
  plan: 'Enterprise' | 'Pro' | 'Starter';
  ltv: string;
  churnRisk: number; // 0-100
}

export interface Ticket {
  id: string;
  ticketId: string; // #4920
  subject: string;
  preview: string;
  status: TicketStatus;
  priority: Priority;
  sentiment: Sentiment;
  type: string; // 'Technical', 'Billing'
  tags: string[];
  lastActive: string;
  customer: Customer;
  messages: Message[];
  aiDraft?: string;
}
