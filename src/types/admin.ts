export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  message: string;
  createdAt: string;
  status: 'new' | 'read' | 'replied';
}

export interface AdminStats {
  totalMessages: number;
  newMessages: number;
  readMessages: number;
  repliedMessages: number;
}

// Çetele sistemi için tipler
export interface LedgerEntry {
  id: string;
  date: string; // YYYY-MM-DD formatında
  customerName: string;
  previousDebt: number;
  eggQuantity: number;
  eggPrice: number;
  totalAmount: number;
  currentDebt: number;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  name: string;
  currentDebt: number;
  totalTransactions: number;
  lastTransactionDate: string;
}

export interface LedgerStats {
  totalCustomers: number;
  totalDebt: number;
  totalTransactions: number;
  todayTransactions: number;
}

