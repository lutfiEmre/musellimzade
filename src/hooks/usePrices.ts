'use client';

import { useState, useEffect } from 'react';
import { EggPrice } from '@/types';

interface UsePricesReturn {
  prices: EggPrice[];
  loading: boolean;
  error: string | null;
  lastUpdated: string | null;
  refetch: () => void;
}

export function usePrices(): UsePricesReturn {
  const [prices, setPrices] = useState<EggPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const fetchPrices = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/prices');
      const data = await response.json();
      
      if (data.success) {
        setPrices(data.data);
        setLastUpdated(data.lastUpdated);
      } else {
        setPrices(data.data); // Fallback data
        setLastUpdated(data.lastUpdated);
        setError(data.error || 'Veri çekilemedi');
      }
    } catch (err) {
      setError('Veri yüklenirken bir hata oluştu');
      console.error('Error fetching prices:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrices();
    
    // Her 5 dakikada bir veriyi güncelle
    const interval = setInterval(fetchPrices, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  return {
    prices,
    loading,
    error,
    lastUpdated,
    refetch: fetchPrices
  };
}
