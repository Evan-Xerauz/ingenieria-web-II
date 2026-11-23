import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

/**
 * Vista para rutas inexistentes (404).
 */
function NotFoundPage() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center p-3 bg-light">
      <div className="card border-0 shadow-sm rounded-4 text-center p-4 p-sm-5" style={{ maxWidth: '480px' }}>
        <div className="display-3 fw-bold text-primary mb-2">404</div>
        <h1 className="h4 fw-bold mb-2">Ruta no encontrada</h1>
        <p className="text-secondary mb-4">
          La dirección <code className="bg-light px-2 py-1 rounded">{location.pathname}</code> no
          existe en <strong>ShopPanel</strong>.
        </p>
        <div className="d-flex justify-content-center gap-2">
          <Link
            to={isAuthenticated ? '/productos' : '/login'}
            className="btn btn-primary px-4"
          >
            <i className="bi bi-house-door me-2"></i>
            {isAuthenticated ? 'Volver al panel de productos' : 'Ir al inicio de sesión'}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
