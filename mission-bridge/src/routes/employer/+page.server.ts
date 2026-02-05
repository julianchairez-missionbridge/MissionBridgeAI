import { supabase } from '$lib/supabaseClient';
import type { PageServerLoad } from './$types';
export const load = (async () => {
  const { data, error } = await supabase.from('Prospecting_Customer').select('*');
  if (error) {
    console.error('Error loading instruments:', error.message);
    return { instruments: [] };
  }
  return {
    instruments: data ?? [],
  };
}) satisfies PageServerLoad;