import { isSupabaseConfigured, supabase } from './supabaseClient.js';

/**
 * Traduce los mensajes de error comunes de Supabase Auth a mensajes comprensibles en español.
 */
function mapAuthError(error) {
  const message = (error?.message || '').toLowerCase();

  if (message.includes('invalid login credentials')) {
    return 'Credenciales incorrectas. Verifica tu correo electrónico y contraseña.';
  }
  if (message.includes('email not confirmed')) {
    return 'El correo del usuario aún no ha sido confirmado en Supabase Auth.';
  }
  if (message.includes('failed to fetch') || message.includes('network')) {
    return 'No se pudo conectar con el servicio de autenticación. Verifica tu conexión o la URL de Supabase.';
  }
  if (message.includes('invalid api key')) {
    return 'La clave pública de Supabase configurada en .env no es válida.';
  }

  return error?.message || 'Ocurrió un error inesperado al iniciar sesión.';
}

/**
 * Inicia sesión con correo y contraseña mediante Supabase Auth.
 */
export async function loginWithEmailPassword(email, password) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Supabase no está configurado. Verifica tu archivo .env con VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY.'
    );
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    throw new Error(mapAuthError(error));
  }

  return data;
}

/**
 * Cierra la sesión activa del usuario en Supabase Auth.
 */
export async function logoutUser() {
  if (!isSupabaseConfigured || !supabase) {
    return;
  }

  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error('No fue posible cerrar la sesión. Intenta nuevamente.');
  }
}

/**
 * Obtiene la sesión activa actual gestionada por Supabase Auth.
 */
export async function getCurrentSession() {
  if (!isSupabaseConfigured || !supabase) {
    return null;
  }

  const { data, error } = await supabase.auth.getSession();
  if (error) {
    throw new Error('No se pudo verificar la sesión actual.');
  }

  return data.session;
}

/**
 * Suscribe un callback a los cambios de estado de autenticación (login, logout, refresh).
 */
export function subscribeToAuthChanges(callback) {
  if (!isSupabaseConfigured || !supabase) {
    return () => {};
  }

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session);
  });

  return () => {
    subscription.unsubscribe();
  };
}
