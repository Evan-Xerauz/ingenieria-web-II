import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Navbar from './Navbar.jsx';
import LoadingSpinner from './LoadingSpinner.jsx';

/**
 * Componente de protección de rutas privadas.
 * Verifica la sesión activa a través de Context API y redirige a /login si no hay usuario autenticado.
 */
function ProtectedRoute() {
  const { isAuthenticated, loadingAuth } = useAuth();

  if (loadingAuth) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <LoadingSpinner message="Verificando sesión con Supabase..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="container py-4 flex-grow-1">
        <Outlet />
      </main>
      <footer className="bg-white border-top py-3 mt-auto">
        <div className="container d-flex flex-column flex-sm-row justify-content-between align-items-center small text-secondary gap-2">
          <span>
            <strong>ShopPanel</strong> &mdash; Panel de Gestión de Pedidos
          </span>
          <span>Ingeniería Web II &bull; UNIMINUTO</span>
        </div>
      </footer>
    </div>
  );
}

export default ProtectedRoute;
