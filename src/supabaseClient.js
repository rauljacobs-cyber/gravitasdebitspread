import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://cxdbqlfgaklzbowimkp.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable__9sPM5In8FVDEPyaMtfGoA_dJLAu';

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('Missing Supabase credentials. Check your .env.local file.');
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Hook to fetch all trades
export const useFetchTrades = async () => {
  try {
    const { data, error } = await supabase
      .from('trades')
      .select('*')
      .order('date', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error('Error fetching trades:', err);
    return [];
  }
};

// Hook to insert a new trade
export const useInsertTrade = async (trade) => {
  try {
    const { data, error } = await supabase
      .from('trades')
      .insert([{
        date: trade.date,
        ticker: trade.ticker,
        direction: trade.direction,
        strike_price: trade.strikePrice,
        expiry_date: trade.expiryDate,
        entry_premium: trade.entryPremium,
        contracts: trade.contracts,
        exit_price: trade.exitPrice,
        exit_date: trade.exitDate,
        status: trade.status,
        entry_reason: trade.entryReason,
        ivr_at_entry: trade.ivrAtEntry,
        notes: trade.notes
      }])
      .select();
    
    if (error) throw error;
    return { success: true, data };
  } catch (err) {
    console.error('Error inserting trade:', err);
    return { success: false, error: err };
  }
};

// Hook to update a trade
export const useUpdateTrade = async (id, updates) => {
  try {
    const { data, error } = await supabase
      .from('trades')
      .update(updates)
      .eq('id', id)
      .select();
    
    if (error) throw error;
    return { success: true, data };
  } catch (err) {
    console.error('Error updating trade:', err);
    return { success: false, error: err };
  }
};

// Hook to delete a trade
export const useDeleteTrade = async (id) => {
  try {
    const { error } = await supabase
      .from('trades')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return { success: true };
  } catch (err) {
    console.error('Error deleting trade:', err);
    return { success: false, error: err };
  }
};

// Hook to fetch no-trade sessions
export const useFetchNoTradeSessions = async () => {
  try {
    const { data, error } = await supabase
      .from('no_trade_sessions')
      .select('*')
      .order('date', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error('Error fetching no-trade sessions:', err);
    return [];
  }
};

// Hook to insert a no-trade session
export const useInsertNoTradeSession = async (session) => {
  try {
    const { data, error } = await supabase
      .from('no_trade_sessions')
      .insert([{
        date: session.date,
        ivr_at_session: session.ivrAtSession,
        primary_reason: session.primaryReason,
        market_notes: session.marketNotes
      }])
      .select();
    
    if (error) throw error;
    return { success: true, data };
  } catch (err) {
    console.error('Error inserting no-trade session:', err);
    return { success: false, error: err };
  }
};
