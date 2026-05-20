import { LedgerEntry, Customer } from '@/types/admin';

const LEDGER_STORAGE_KEY = 'ledger_entries';
const CUSTOMERS_STORAGE_KEY = 'customers';

// Çetele girişlerini localStorage'a kaydet
export const saveLedgerEntry = (entry: LedgerEntry): void => {
  try {
    const existingEntries = getLedgerEntries();
    const updatedEntries = [entry, ...existingEntries];
    localStorage.setItem(LEDGER_STORAGE_KEY, JSON.stringify(updatedEntries));
    
    // Müşteriyi de güncelle
    updateCustomer(entry.customerName, entry.currentDebt, entry.date);
  } catch (error) {
    console.error('Error saving ledger entry to localStorage:', error);
  }
};

// Tüm çetele girişlerini al
export const getLedgerEntries = (): LedgerEntry[] => {
  try {
    const entries = localStorage.getItem(LEDGER_STORAGE_KEY);
    return entries ? JSON.parse(entries) : [];
  } catch (error) {
    console.error('Error loading ledger entries from localStorage:', error);
    return [];
  }
};

// Çetele girişini güncelle
export const updateLedgerEntry = (id: string, updatedEntry: Partial<LedgerEntry>): void => {
  try {
    const entries = getLedgerEntries();
    const updatedEntries = entries.map(entry =>
      entry.id === id ? { ...entry, ...updatedEntry, updatedAt: new Date().toISOString() } : entry
    );
    localStorage.setItem(LEDGER_STORAGE_KEY, JSON.stringify(updatedEntries));
  } catch (error) {
    console.error('Error updating ledger entry:', error);
  }
};

// Çetele girişini sil
export const deleteLedgerEntry = (id: string): void => {
  try {
    const entries = getLedgerEntries();
    const updatedEntries = entries.filter(entry => entry.id !== id);
    localStorage.setItem(LEDGER_STORAGE_KEY, JSON.stringify(updatedEntries));
  } catch (error) {
    console.error('Error deleting ledger entry:', error);
  }
};

// Müşteriyi güncelle
export const updateCustomer = (customerName: string, currentDebt: number, lastTransactionDate: string): void => {
  try {
    const customers = getCustomers();
    const existingCustomerIndex = customers.findIndex(c => c.name === customerName);
    
    if (existingCustomerIndex >= 0) {
      // Mevcut müşteriyi güncelle
      customers[existingCustomerIndex] = {
        ...customers[existingCustomerIndex],
        currentDebt,
        lastTransactionDate,
        totalTransactions: customers[existingCustomerIndex].totalTransactions + 1
      };
    } else {
      // Yeni müşteri ekle
      const newCustomer: Customer = {
        id: Date.now().toString(),
        name: customerName,
        currentDebt,
        totalTransactions: 1,
        lastTransactionDate
      };
      customers.push(newCustomer);
    }
    
    localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(customers));
  } catch (error) {
    console.error('Error updating customer:', error);
  }
};

// Tüm müşterileri al
export const getCustomers = (): Customer[] => {
  try {
    const customers = localStorage.getItem(CUSTOMERS_STORAGE_KEY);
    return customers ? JSON.parse(customers) : [];
  } catch (error) {
    console.error('Error loading customers from localStorage:', error);
    return [];
  }
};

// Belirli tarih aralığındaki girişleri al
export const getLedgerEntriesByDateRange = (startDate: string, endDate: string): LedgerEntry[] => {
  const entries = getLedgerEntries();
  return entries.filter(entry => entry.date >= startDate && entry.date <= endDate);
};

// Belirli müşterinin girişlerini al
export const getLedgerEntriesByCustomer = (customerName: string): LedgerEntry[] => {
  const entries = getLedgerEntries();
  return entries.filter(entry => entry.customerName === customerName);
};

// Excel için veri formatla
export const formatForExcel = (entries: LedgerEntry[]) => {
  return entries.map(entry => ({
    'Tarih': entry.date,
    'Müşteri Adı': entry.customerName,
    'Önceki Borç': entry.previousDebt,
    'Yumurta Miktarı': entry.eggQuantity,
    'Yumurta Fiyatı': entry.eggPrice,
    'Toplam Tutar': entry.totalAmount,
    'Güncel Borç': entry.currentDebt
  }));
};

// Excel verisini parse et
export const parseFromExcel = (
  data: Array<Record<string, string | number>>
): Omit<LedgerEntry, 'id' | 'createdAt' | 'updatedAt'>[] => {
  return data.map(row => ({
    date: String(row['Tarih'] ?? ''),
    customerName: String(row['Müşteri Adı'] ?? ''),
    previousDebt: Number(row['Önceki Borç']) || 0,
    eggQuantity: Number(row['Yumurta Miktarı']) || 0,
    eggPrice: Number(row['Yumurta Fiyatı']) || 0,
    totalAmount: Number(row['Toplam Tutar']) || 0,
    currentDebt: Number(row['Güncel Borç']) || 0
  }));
};

// Tüm verileri temizle
export const clearAllLedgerData = (): void => {
  try {
    localStorage.removeItem(LEDGER_STORAGE_KEY);
    localStorage.removeItem(CUSTOMERS_STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing ledger data:', error);
  }
};

