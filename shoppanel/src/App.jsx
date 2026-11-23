import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LoginPage from './pages/LoginPage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import OrdersPage from './pages/OrdersPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

/**
 * Definición central de rutas SPA mediante React Router.
 * - Ruta pública: /login
 * - Rutas protegidas: /productos, /productos/:id, /pedidos
 * - Ruta comodín para páginas inexistentes: *
 */
function App() {
  return (
    <Routes>
      {/* Redirección inicial hacia el panel principal de productos */}
      <Route path="/" element={<Navigate to="/productos" replace />} />

      {/* Ruta pública de inicio de sesión */}
      <Route path="/login" element={<LoginPage />} />

      {/* Rutas protegidas que requieren sesión activa en Supabase Auth */}
      <Route element={<ProtectedRoute />}>
        <Route path="/productos" element={<ProductsPage />} />
        <Route path="/productos/:id" element={<ProductDetailPage />} />
        <Route path="/pedidos" element={<OrdersPage />} />
      </Route>

      {/* Ruta para direcciones inexistentes */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
