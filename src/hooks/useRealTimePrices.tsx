import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

interface APMCPrice {
  id: string;
  commodity: string;
  market: string;
  state: string;
  min_price: number;
  max_price: number;
  modal_price: number;
  date: string;
  created_at: string;
}

export const useRealTimePrices = () => {
  const [prices, setPrices] = useState<APMCPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch initial prices
    fetchPrices();

    // Set up real-time subscription
    const channel = supabase
      .channel('apmc_prices_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'apmc_prices',
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setPrices(prev => [payload.new as APMCPrice, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            setPrices(prev =>
              prev.map(p =>
                p.id === payload.new.id ? payload.new as APMCPrice : p
              )
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchPrices = async () => {
    try {
      const { data, error } = await supabase
        .from('apmc_prices')
        .select('*')
        .order('date', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;

      setPrices(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch prices');
    } finally {
      setLoading(false);
    }
  };

  const getPriceForCommodity = (commodity: string) => {
    return prices.find(p => 
      p.commodity.toLowerCase() === commodity.toLowerCase()
    );
  };

  const getPricesForMarket = (market: string) => {
    return prices.filter(p => 
      p.market.toLowerCase().includes(market.toLowerCase())
    );
  };

  return {
    prices,
    loading,
    error,
    getPriceForCommodity,
    getPricesForMarket,
    refetch: fetchPrices,
  };
};