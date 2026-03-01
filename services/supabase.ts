import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

export const syncDataToSupabase = async (table: string, data: object) => {
  if (!supabase) return { success: false, error: 'Supabase not configured' };
  try {
    const { error } = await supabase
      .from(table)
      .upsert(data, { onConflict: 'id' });
    
    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error(`Error syncing to ${table}:`, error);
    return { success: false, error };
  }
};

export const fetchDataFromSupabase = async (table: string) => {
  if (!supabase) return { success: false, error: 'Supabase not configured' };
  try {
    const { data, error } = await supabase
      .from(table)
      .select('*');
    
    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error(`Error fetching from ${table}:`, error);
    return { success: false, error };
  }
};

export const deleteFromSupabase = async (table: string, id: string) => {
  if (!supabase) return { success: false, error: 'Supabase not configured' };
  try {
    const { error } = await supabase
      .from(table)
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error(`Error deleting from ${table}:`, error);
    return { success: false, error };
  }
};
