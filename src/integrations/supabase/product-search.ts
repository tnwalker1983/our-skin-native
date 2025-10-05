
import { supabase } from './client';

export const searchProducts = async (query: string) => {
  const { data, error } = await supabase.functions.invoke('search-products', {
    body: { query },
  });

  if (error) {
    throw new Error(`Product search error: ${error.message}`);
  }

  return data;
};
