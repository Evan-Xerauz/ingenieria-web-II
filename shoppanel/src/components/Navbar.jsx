import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getStoredOrders } from '../services/ordersStorageService.js';

/**
 * Barra de navegación principal del panel autenticado.
 * Consulta el usuario desde Context API y muestra enlaces, contador de pedidos y cierre de sesión.
 */
function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [ordersCount, setOrdersCount] = useState(() => getStoredOrders().length);

  useEffect(() => {
    const syncCount = () => {
      setOrdersCount(getStoredOrders().length);
    };

    window.addEventListener('shoppanel-orders-updated', syncCount);
    window.addEventListener('storage', syncCount);
    return () => {
      window.removeEventListener('shoppanel-orders-updated', syncCount);
      window.removeEventListener('storage', syncCount);
    };
  }, []);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch (error) {
      console.error(error);
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sp-navbar shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/productos">
          <span className="bg-white text-primary rounded-2 px-2 py-1 d-inline-flex align-items-center">
            <i className="bi bi-bag-check-fill"></i>
          </span>
          <span>ShopPanel</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="shoppanelNavbar"
          aria-expanded={menuOpen}
          aria-label="Abrir navegación"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`} id="shoppanelNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-3">
            <li className="nav-item">
              <NavLink
                to="/productos"
                className={({ isActive }) =>
                  `nav-link px-3 rounded-2 ${isActive ? 'active fw-semibold bg-white bg-opacity-10' : ''}`
                }
                onClick={() => setMenuOpen(false)}
              >
                <i className="bi bi-grid me-1"></i>
                Productos
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/pedidos"
                className={({ isActive }) =>
                  `nav-link px-3 rounded-2 d-flex align-items-center gap-2 ${
                    isActive ? 'active fw-semibold bg-white bg-opacity-10' : ''
                  }`
                }
                onClick={() => setMenuOpen(false)}
              >
                <span>
                  <i className="bi bi-receipt me-1"></i>
                  Mis Pedidos
                </span>
                <span className="badge rounded-pill text-bg-warning text-dark">
                  {ordersCount}
                </span>
              </NavLink>
            </li>
          </ul>

          <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-2 gap-lg-3">
            <div className="d-flex align-items-center gap-2 text-white bg-white bg-opacity-10 px-3 py-1 rounded-pill small">
              <i className="bi bi-person-circle text-info"></i>
              <span className="text-truncate" style={{ maxWidth: '220px' }} title={user?.email}>
                {user?.email || 'Usuario autenticado'}
              </span>
              <span className="badge text-bg-success rounded-pill">Activo</span>
            </div>

            <button
              type="button"
              className="btn btn-outline-light btn-sm px-3"
              onClick={handleLogout}
              disabled={loggingOut}
            >
              {loggingOut ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Saliendo...
                </>
              ) : (
                <>
                  <i className="bi bi-box-arrow-right me-1"></i>
                  Cerrar sesión
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
