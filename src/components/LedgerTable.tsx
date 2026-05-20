'use client';

import { useState, useEffect, useRef } from 'react';
import { LedgerEntry, LedgerStats } from '@/types/admin';
import { 
  saveLedgerEntry, 
  getLedgerEntries, 
  updateLedgerEntry, 
  deleteLedgerEntry,
  getCustomers,
  formatForExcel,
  parseFromExcel,
  clearAllLedgerData
} from '@/lib/ledgerStorage';

interface LedgerTableProps {
  onStatsUpdate?: (stats: LedgerStats) => void;
}

export default function LedgerTable({ onStatsUpdate }: LedgerTableProps) {
  const [entries, setEntries] = useState<LedgerEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<LedgerEntry | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    customerName: '',
    previousDebt: 0,
    eggQuantity: 0,
    eggPrice: 0,
    totalAmount: 0,
    currentDebt: 0
  });

  useEffect(() => {
    loadEntries();
  }, []);

  useEffect(() => {
    // Toplam tutar ve güncel borcu otomatik hesapla
    const totalAmount = formData.eggQuantity * formData.eggPrice;
    const currentDebt = formData.previousDebt + totalAmount;
    
    setFormData(prev => ({
      ...prev,
      totalAmount,
      currentDebt
    }));
  }, [formData.eggQuantity, formData.eggPrice, formData.previousDebt]);

  const loadEntries = () => {
    try {
      setLoading(true);
      const loadedEntries = getLedgerEntries();
      setEntries(loadedEntries);
      calculateStats(loadedEntries);
    } catch (err) {
      console.error('Error loading entries:', err);
      setError('Veriler yüklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (ledgerEntries: LedgerEntry[]) => {
    const customers = getCustomers();
    const today = new Date().toISOString().split('T')[0];
    
    const stats: LedgerStats = {
      totalCustomers: customers.length,
      totalDebt: customers.reduce((sum, customer) => sum + customer.currentDebt, 0),
      totalTransactions: ledgerEntries.length,
      todayTransactions: ledgerEntries.filter(entry => entry.date === today).length
    };

    onStatsUpdate?.(stats);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingEntry) {
        // Güncelleme
        const updatedEntry: LedgerEntry = {
          ...editingEntry,
          ...formData,
          updatedAt: new Date().toISOString()
        };
        updateLedgerEntry(editingEntry.id, updatedEntry);
        setEditingEntry(null);
      } else {
        // Yeni giriş
        const newEntry: LedgerEntry = {
          id: Date.now().toString(),
          ...formData,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        saveLedgerEntry(newEntry);
      }

      setFormData({
        date: new Date().toISOString().split('T')[0],
        customerName: '',
        previousDebt: 0,
        eggQuantity: 0,
        eggPrice: 0,
        totalAmount: 0,
        currentDebt: 0
      });
      setShowAddForm(false);
      loadEntries();
    } catch (err) {
      console.error('Error saving entry:', err);
      setError('Kayıt işlemi başarısız');
    }
  };

  const handleEdit = (entry: LedgerEntry) => {
    setEditingEntry(entry);
    setFormData({
      date: entry.date,
      customerName: entry.customerName,
      previousDebt: entry.previousDebt,
      eggQuantity: entry.eggQuantity,
      eggPrice: entry.eggPrice,
      totalAmount: entry.totalAmount,
      currentDebt: entry.currentDebt
    });
    setShowAddForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Bu girişi silmek istediğinizden emin misiniz?')) {
      try {
        deleteLedgerEntry(id);
        loadEntries();
      } catch (err) {
        console.error('Error deleting entry:', err);
        setError('Silme işlemi başarısız');
      }
    }
  };

  const exportToExcel = () => {
    try {
      const data = formatForExcel(entries);
      const csv = convertToCSV(data);
      downloadCSV(csv, 'cetele.csv');
    } catch (err) {
      console.error('Error exporting to Excel:', err);
      setError('Excel dışa aktarma başarısız');
    }
  };

  const convertToCSV = (data: Array<Record<string, string | number>>) => {
    if (data.length === 0) return '';
    
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => `"${row[header]}"`).join(','))
    ].join('\n');
    
    return csvContent;
  };

  const downloadCSV = (csv: string, filename: string) => {
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const csv = event.target?.result as string;
        const lines = csv.split('\n');
        const headers = lines[0].split(',').map(h => h.replace(/"/g, '').trim());
        
        const data = lines.slice(1).map(line => {
          const values = line.split(',').map(v => v.replace(/"/g, '').trim());
          const row: Record<string, string> = {};
          headers.forEach((header, index) => {
            row[header] = values[index] || '';
          });
          return row;
        }).filter(row => row['Müşteri Adı']); // Boş satırları filtrele

        const parsedEntries = parseFromExcel(data);
        
        // Parsed entries'leri kaydet
        parsedEntries.forEach(entryData => {
          const newEntry: LedgerEntry = {
            id: Date.now().toString() + Math.random(),
            ...entryData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };
          saveLedgerEntry(newEntry);
        });

        loadEntries();
        setError(null);
      } catch (err) {
        console.error('Error parsing file:', err);
        setError('Dosya yükleme başarısız. CSV formatını kontrol edin.');
      }
    };
    reader.readAsText(file);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('tr-TR');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
        <span className="ml-4 text-gray-600">Çetele yükleniyor...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Çetele Tablosu</h2>
        <div className="flex space-x-3">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".csv"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
          >
            📁 Excel Yükle
          </button>
          <button
            onClick={exportToExcel}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            📊 Excel İndir
          </button>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors"
          >
            ➕ Yeni Giriş
          </button>
          <button
            onClick={() => {
              if (confirm('Tüm çetele verilerini silmek istediğinizden emin misiniz?')) {
                clearAllLedgerData();
                loadEntries();
              }
            }}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
            🗑️ Tümünü Sil
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="bg-white rounded-lg shadow-lg p-6 border">
          <h3 className="text-lg font-semibold mb-4">
            {editingEntry ? 'Girişi Düzenle' : 'Yeni Çetele Girişi'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tarih
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-black focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Müşteri Adı
              </label>
              <input
                type="text"
                value={formData.customerName}
                onChange={(e) => setFormData(prev => ({ ...prev, customerName: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-black focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                placeholder="Örn: Emre Market"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Önceki Borç (₺)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.previousDebt}
                onChange={(e) => setFormData(prev => ({ ...prev, previousDebt: parseFloat(e.target.value) || 0 }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-black focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Yumurta Miktarı
              </label>
              <input
                type="number"
                value={formData.eggQuantity}
                onChange={(e) => setFormData(prev => ({ ...prev, eggQuantity: parseInt(e.target.value) || 0 }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-black focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                placeholder="Örn: 30"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Yumurta Fiyatı (₺)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.eggPrice}
                onChange={(e) => setFormData(prev => ({ ...prev, eggPrice: parseFloat(e.target.value) || 0 }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-black focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                placeholder="Örn: 5.50"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Toplam Tutar (₺)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.totalAmount}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-100 text-black"
                readOnly
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Güncel Borç (₺)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.currentDebt}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-100 text-black"
                readOnly
              />
            </div>

            <div className="md:col-span-3 flex space-x-3">
              <button
                type="submit"
                className="bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition-colors"
              >
                {editingEntry ? 'Güncelle' : 'Kaydet'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setEditingEntry(null);
                  setFormData({
                    date: new Date().toISOString().split('T')[0],
                    customerName: '',
                    previousDebt: 0,
                    eggQuantity: 0,
                    eggPrice: 0,
                    totalAmount: 0,
                    currentDebt: 0
                  });
                }}
                className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors"
              >
                İptal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {entries.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            <span className="text-4xl">📋</span>
            <p className="mt-2">Henüz çetele girişi bulunmuyor</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="mt-4 bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors"
            >
              İlk Girişi Ekle
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tarih
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Müşteri Adı
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Önceki Borç
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Yumurta Miktarı
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Yumurta Fiyatı
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Toplam Tutar
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Güncel Borç
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    İşlemler
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {entries.map((entry, index) => (
                  <tr key={entry.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatDate(entry.date)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {entry.customerName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                      {formatCurrency(entry.previousDebt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                      {entry.eggQuantity}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                      {formatCurrency(entry.eggPrice)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                      {formatCurrency(entry.totalAmount)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-red-600 text-right">
                      {formatCurrency(entry.currentDebt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                      <div className="flex justify-center space-x-2">
                        <button
                          onClick={() => handleEdit(entry)}
                          className="text-blue-600 hover:text-blue-900 px-2 py-1 rounded"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(entry.id)}
                          className="text-red-600 hover:text-red-900 px-2 py-1 rounded"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
