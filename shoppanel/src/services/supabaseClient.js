import { createClient } from '@supabase/supabase-js';

// Lectura de variables de entorno configuradas en .env (nunca se exponen en el repositorio)
const rawUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || '';
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() || '';

// Normaliza la URL en caso de que incluya el sufijo /rest/v1 de la Data API
const supabaseUrl = rawUrl.replace(/\/rest\/v1\/?$/i, '');

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);

if (!isSupabaseConfigured) {
  console.error(
    'Faltan variables de entorno de Supabase. Crea un archivo .env con VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY.'
  );
}

// Cliente oficial de Supabase. La persistencia de sesión es gestionada automáticamente por Supabase Auth.
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublishableKey)
  : null;
