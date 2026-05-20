'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ContactMessage, AdminStats, LedgerStats } from '@/types/admin';
import { getMessages, updateMessageStatus as updateLocalMessageStatus, deleteMessage as deleteLocalMessage } from '@/lib/messageStorage';
import LedgerTable from '@/components/LedgerTable';

export default function AdminPanel() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [stats, setStats] = useState<AdminStats>({
    totalMessages: 0,
    newMessages: 0,
    readMessages: 0,
    repliedMessages: 0
  });
  const [ledgerStats, setLedgerStats] = useState<LedgerStats>({
    totalCustomers: 0,
    totalDebt: 0,
    totalTransactions: 0,
    todayTransactions: 0
  });
  const [activeTab, setActiveTab] = useState<'messages' | 'ledger'>('messages');
  const router = useRouter();

  const checkAuthentication = async () => {
    try {
      const response = await fetch('/api/admin/verify');
      const data = await response.json();
      
      if (data.success && data.authenticated) {
        setAuthenticated(true);
        fetchMessages();
      } else {
        setAuthenticated(false);
        router.push('/admin/login');
      }
    } catch {
      setAuthenticated(false);
      router.push('/admin/login');
    } finally {
      setCheckingAuth(false);
    }
  };

  const fetchMessages = async () => {
    try {
      setLoading(true);
      console.log('Fetching messages from localStorage...');
      
      // localStorage'dan mesajları al
      const localMessages = getMessages();
      console.log('Local messages:', localMessages);
      
      // API'den de mesajları al (backup)
      try {
        const response = await fetch('/api/admin/messages');
        const data = await response.json();
        console.log('API messages:', data);
        
        // Her iki kaynaktan da mesajları birleştir
        const allMessages = [...localMessages, ...(data.success ? data.data : [])];
        
        // Duplicate'leri kaldır (id'ye göre)
        const uniqueMessages = allMessages.filter((message, index, self) => 
          index === self.findIndex(m => m.id === message.id)
        );
        
        // Tarihe göre sırala
        const sortedMessages = uniqueMessages.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        
        setMessages(sortedMessages);
        calculateStats(sortedMessages);
        console.log('All messages loaded:', sortedMessages.length);
      } catch (apiError) {
        console.warn('API failed, using only local messages:', apiError);
        setMessages(localMessages);
        calculateStats(localMessages);
        console.log('Local messages loaded:', localMessages.length);
      }
      
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Mesajlar yüklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (msgs: ContactMessage[]) => {
    setStats({
      totalMessages: msgs.length,
      newMessages: msgs.filter(m => m.status === 'new').length,
      readMessages: msgs.filter(m => m.status === 'read').length,
      repliedMessages: msgs.filter(m => m.status === 'replied').length
    });
  };

  const updateMessageStatus = async (id: string, status: 'new' | 'read' | 'replied') => {
    try {
      // localStorage'da güncelle
      updateLocalMessageStatus(id, status);
      
      // API'ye de gönder (backup için)
      try {
        const response = await fetch('/api/admin/messages', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, status })
        });
        console.log('API update response:', response.ok);
      } catch (apiError) {
        console.warn('API update failed, but local update succeeded:', apiError);
      }
      
      // Mesajları yeniden yükle
      fetchMessages();
    } catch (err) {
      console.error('Error updating message:', err);
    }
  };

  const deleteMessage = async (id: string) => {
    if (!confirm('Bu mesajı silmek istediğinizden emin misiniz?')) return;
    
    try {
      // localStorage'dan sil
      deleteLocalMessage(id);
      
      // API'ye de gönder (backup için)
      try {
        const response = await fetch('/api/admin/messages', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id })
        });
        console.log('API delete response:', response.ok);
      } catch (apiError) {
        console.warn('API delete failed, but local delete succeeded:', apiError);
      }
      
      // Mesajları yeniden yükle
      fetchMessages();
    } catch (err) {
      console.error('Error deleting message:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      setAuthenticated(false);
      router.push('/admin/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  /* eslint-disable react-hooks/exhaustive-deps */
  useEffect(() => {
    checkAuthentication();
    // Her 30 saniyede bir güncelle (sadece authenticated ise)
    const interval = setInterval(() => {
      if (authenticated) {
        fetchMessages();
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [authenticated]);
  /* eslint-enable react-hooks/exhaustive-deps */

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('tr-TR');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-red-100 text-red-800';
      case 'read': return 'bg-yellow-100 text-yellow-800';
      case 'replied': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'new': return 'Yeni';
      case 'read': return 'Okundu';
      case 'replied': return 'Yanıtlandı';
      default: return 'Bilinmiyor';
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Kimlik doğrulanıyor...</p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Yönlendiriliyor...</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Paneli</h1>
              <p className="text-gray-600">Müsellimzade Yumurta - Mesaj Yönetimi</p>
            </div>
            <div className="flex space-x-3">
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setActiveTab('messages')}
                  className={`px-4 py-2 rounded-md transition-colors ${
                    activeTab === 'messages'
                      ? 'bg-white text-gray-900 shadow'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  📧 Mesajlar
                </button>
                <button
                  onClick={() => setActiveTab('ledger')}
                  className={`px-4 py-2 rounded-md transition-colors ${
                    activeTab === 'ledger'
                      ? 'bg-white text-gray-900 shadow'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  📋 Çetele
                </button>
              </div>
              <button
                onClick={fetchMessages}
                className="bg-yellow-500 cursor-pointer text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors"
              >
                Yenile
              </button>
              <button
                onClick={handleLogout}
                className="bg-red-500 cursor-pointer text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
              >
                Çıkış Yap
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {activeTab === 'messages' ? (
            // Mesaj istatistikleri
            <>
              <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <span className="text-2xl">📧</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Toplam Mesaj</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalMessages}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <span className="text-2xl">🆕</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Yeni Mesajlar</p>
                <p className="text-2xl font-bold text-red-600">{stats.newMessages}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <span className="text-2xl">👁️</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Okunmuş</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.readMessages}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <span className="text-2xl">✅</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Yanıtlanmış</p>
                <p className="text-2xl font-bold text-green-600">{stats.repliedMessages}</p>
              </div>
            </div>
              </div>
            </>
          ) : (
            // Çetele istatistikleri
            <>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <span className="text-2xl">👥</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Toplam Müşteri</p>
                    <p className="text-2xl font-bold text-gray-900">{ledgerStats.totalCustomers}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <span className="text-2xl">💰</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Toplam Borç</p>
                    <p className="text-2xl font-bold text-red-600">
                      {new Intl.NumberFormat('tr-TR', {
                        style: 'currency',
                        currency: 'TRY'
                      }).format(ledgerStats.totalDebt)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <span className="text-2xl">📋</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Toplam İşlem</p>
                    <p className="text-2xl font-bold text-yellow-600">{ledgerStats.totalTransactions}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <span className="text-2xl">📅</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Bugünkü İşlem</p>
                    <p className="text-2xl font-bold text-green-600">{ledgerStats.todayTransactions}</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Content Area */}
        {activeTab === 'messages' ? (
          /* Messages List */
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Gelen Mesajlar</h2>
            </div>

          {error && (
            <div className="p-6 bg-red-50 border-l-4 border-red-400">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {messages.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              <span className="text-4xl">📭</span>
              <p className="mt-2">Henüz mesaj bulunmuyor</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {messages.map((message) => (
                <div key={message.id} className="p-6 hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {message.name}
                        </h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(message.status)}`}>
                          {getStatusText(message.status)}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                        <span className="flex items-center">
                          <span className="mr-1">📞</span>
                          {message.phone}
                        </span>
                        <span className="flex items-center">
                          <span className="mr-1">🕒</span>
                          {formatDate(message.createdAt)}
                        </span>
                      </div>
                      
                      <p className="text-gray-700 leading-relaxed">
                        {message.message}
                      </p>
                    </div>
                    
                    <div className="flex space-x-2 ml-4">
                      {message.status === 'new' && (
                        <button
                          onClick={() => updateMessageStatus(message.id, 'read')}
                          className="px-3 py-1 cursor-pointer text-xs bg-yellow-100 text-yellow-800 rounded hover:bg-yellow-200 transition-colors"
                        >
                          Okundu İşaretle
                        </button>
                      )}
                      
                      {message.status === 'read' && (
                        <button
                          onClick={() => updateMessageStatus(message.id, 'replied')}
                          className="px-3 py-1 cursor-pointer text-xs bg-green-100 text-green-800 rounded hover:bg-green-200 transition-colors"
                        >
                          Yanıtlandı İşaretle
                        </button>
                      )}
                      
                      <button
                        onClick={() => window.open(`tel:${message.phone}`)}
                        className="px-3 py-1 cursor-pointer text-xs bg-blue-100 text-blue-800 rounded hover:bg-blue-200 transition-colors"
                      >
                        Ara
                      </button>
                      
                      <button
                        onClick={() => deleteMessage(message.id)}
                        className="px-3 py-1 text-xs bg-red-100 text-red-800 rounded hover:bg-red-200 transition-colors"
                      >
                        Sil
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          </div>
        ) : (
          /* Ledger Table */
          <LedgerTable onStatsUpdate={setLedgerStats} />
        )}
      </div>
    </div>
  );
}
