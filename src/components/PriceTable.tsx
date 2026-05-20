'use client';

import { EggPrice } from '@/types';
import { usePrices } from '@/hooks/usePrices';

interface PriceTableProps {
  prices?: EggPrice[];
}

export default function PriceTable({ prices: staticPrices }: PriceTableProps) {
  const { prices, loading, error, lastUpdated, refetch } = usePrices();
  const displayPrices = prices.length > 0 ? prices : staticPrices || [];
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('tr-TR').format(price);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-hidden">
        <div className="bg-white shadow-lg rounded-lg overflow-hidden h-full flex flex-col">
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 px-6 py-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-white text-center">
                  Güncel Fiyat Listesi
                </h2>
                <p className="text-yellow-100 text-center mt-2">
                  {displayPrices[0]?.dateRange}
                </p>
              </div>
              <div className="flex flex-col items-end space-y-2">
                <button
                  onClick={refetch}
                  disabled={loading}
                  className="bg-white cursor-pointer !text-black bg-opacity-20 text-white px-4 py-2 rounded-lg hover:bg-opacity-30 transition-colors duration-200 disabled:opacity-50"
                >
                  {loading ? 'Yenileniyor...' : 'Yenile'}
                </button>
                {lastUpdated && (
                  <p className="text-xs text-yellow-100">
                    Son güncelleme: {new Date(lastUpdated).toLocaleString('tr-TR')}
                  </p>
                )}
              </div>
            </div>
          </div>
          
          {error && (
            <div className="bg-red-50 border-l-4 border-red-400 p-4">
              <div className="flex">
                <div className="ml-3">
                  <p className="text-sm text-red-700">
                    {error}
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {loading && displayPrices.length === 0 && (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
              <span className="ml-4 text-gray-600">Fiyatlar yükleniyor...</span>
            </div>
          )}
          
          <div className="flex-1 overflow-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ürün Adı
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    KDV&apos;siz Fiyat (₺)
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    KDV&apos;li Fiyat (₺)
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tarih Aralığı
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {displayPrices.map((price, index) => (
                  <tr 
                    key={price.id} 
                    className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-yellow-50 transition-colors duration-200`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 flex items-center justify-center">
                            <span className="text-white font-bold text-sm">🥚</span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {price.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="text-sm font-semibold text-gray-900">
                        {formatPrice(price.priceWithoutVAT)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="text-sm font-bold text-green-600">
                        {formatPrice(price.priceWithVAT)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {price.dateRange}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
