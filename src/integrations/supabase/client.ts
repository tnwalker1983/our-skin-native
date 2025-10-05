import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ygagzswbopisczqmtsot.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlnYWd6c3dib3Bpc2N6cW10c290Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzY2MzQ1OTAsImV4cCI6MjA1MjIxMDU5MH0.MfmU5xkBvewqTVGfdmJlowQQ13npTDRB4vszgy647kM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export const listBuckets = async () => {
  const { data, error } = await supabase.storage.listBuckets();
  if (error) {
    throw new Error(`Supabase listBuckets error: ${error.message}`);
  }
  return data;
};