import { createContext, useContext, useEffect, useState } from 'react';
import {
  getCurrentSession,
  loginWithEmailPassword,
  logoutUser,
  subscribeToAuthChanges,
} from '../services/authService.js';

const AuthContext = createContext(null);

/**
 * Proveedor global de autenticación mediante Context API.
 * Centraliza usuario, sesión de Supabase Auth, estado de autenticación y funciones de login/logout.
 */
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function initializeSession() {
      try {
        const activeSession = await getCurrentSession();
        if (isMounted) {
          setSession(activeSession);
          setUser(activeSession?.user ?? null);
        }
      } catch (error) {
        console.error('Error al inicializar la sesión:', error);
      } finally {
        if (isMounted) {
          setLoadingAuth(false);
        }
      }
    }

    initializeSession();

    // Escucha en tiempo real los cambios de sesión gestionados por Supabase Auth
    const unsubscribe = subscribeToAuthChanges((updatedSession) => {
      if (isMounted) {
        setSession(updatedSession);
        setUser(updatedSession?.user ?? null);
        setLoadingAuth(false);
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  async function login(email, password) {
    const data = await loginWithEmailPassword(email, password);
    setSession(data.session);
    setUser(data.user);
    return data;
  }

  async function logout() {
    await logoutUser();
    setSession(null);
    setUser(null);
  }

  const value = {
    user,
    session,
    isAuthenticated: Boolean(session?.user),
    loadingAuth,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook personalizado para consumir el contexto de autenticación en cualquier componente.
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe utilizarse dentro de un AuthProvider.');
  }
  return context;
}
