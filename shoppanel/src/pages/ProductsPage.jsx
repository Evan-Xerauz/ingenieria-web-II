import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { fetchProducts, searchProducts } from '../services/productsService.js';
import { addSimulatedOrder, getStoredOrders } from '../services/ordersStorageService.js';
import ProductCard from '../components/ProductCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import ErrorAlert from '../components/ErrorAlert.jsx';

/**
 * Panel principal y catálogo de productos consumido desde DummyJSON.
 * Permite buscar productos, ver su detalle y registrar pedidos simulados con persistencia local.
 */
function ProductsPage() {
  const { user } = useAuth();

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState(() => getStoredOrders());
  const [searchTerm, setSearchTerm] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState(null);

  async function loadProducts(query = '') {
    setLoading(true);
    setError('');
    try {
      const data = query.trim() ? await searchProducts(query) : await fetchProducts();
      setProducts(data);
      setActiveQuery(query.trim());
    } catch (err) {
      setError(err.message || 'No se pudieron cargar los productos.');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function handleSearchSubmit(event) {
    event.preventDefault();
    loadProducts(searchTerm);
  }

  function handleClearSearch() {
    setSearchTerm('');
    loadProducts('');
  }

  function handleAddOrder(product) {
    const { newOrder, updatedOrders } = addSimulatedOrder(product);
    setOrders(updatedOrders);
    setFeedback({
      orderId: newOrder.orderId,
      title: product.title,
    });
  }

  function getOrderCountForProduct(productId) {
    return orders.filter((order) => order.productId === productId).length;
  }

  return (
    <div>
      {/* Encabezado del panel */}
      <div className="bg-white border rounded-4 p-4 mb-4 shadow-sm">
        <div className="row align-items-center g-3">
          <div className="col-12 col-lg-7">
            <span className="badge text-bg-primary bg-opacity-10 text-primary mb-2">
              Panel Principal &bull; Catálogo DummyJSON
            </span>
            <h1 className="h3 fw-bold mb-1">Productos Disponibles</h1>
            <p className="text-secondary mb-0">
              Sesión iniciada como <strong>{user?.email}</strong>. Selecciona productos para
              registrar pedidos simulados o consulta su ficha técnica.
            </p>
          </div>

          <div className="col-12 col-lg-5">
            <form onSubmit={handleSearchSubmit} className="d-flex gap-2">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search text-secondary"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Buscar producto (ej. phone, laptop)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={handleClearSearch}
                    title="Limpiar búsqueda"
                  >
                    <i className="bi bi-x-lg"></i>
                  </button>
                )}
              </div>
              <button type="submit" className="btn btn-primary px-3 flex-shrink-0">
                Buscar
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Confirmación de pedido registrado */}
      {feedback && (
        <div
          className="alert alert-success alert-dismissible fade show d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 shadow-sm"
          role="alert"
        >
          <div>
            <i className="bi bi-check-circle-fill me-2"></i>
            Pedido <strong>{feedback.orderId}</strong> registrado para{' '}
            <strong>{feedback.title}</strong> con estado <span className="badge text-bg-warning text-dark">Pendiente</span>.
          </div>
          <div className="d-flex align-items-center gap-2">
            <Link to="/pedidos" className="btn btn-success btn-sm">
              Ir a Mis Pedidos ({orders.length})
            </Link>
            <button
              type="button"
              className="btn-close position-static"
              aria-label="Cerrar"
              onClick={() => setFeedback(null)}
            ></button>
          </div>
        </div>
      )}

      {/* Manejo de errores de API */}
      <ErrorAlert
        title="Error al consultar el catálogo"
        message={error}
        onRetry={() => loadProducts(activeQuery)}
      />

      {/* Estado de carga */}
      {loading ? (
        <LoadingSpinner message="Consultando productos desde DummyJSON..." />
      ) : !error && products.length === 0 ? (
        <div className="card border-0 shadow-sm text-center py-5">
          <div className="card-body">
            <i className="bi bi-search fs-1 text-secondary mb-3 d-block"></i>
            <h2 className="h5 fw-bold">No se encontraron productos</h2>
            <p className="text-secondary mb-3">
              No hay resultados para &ldquo;{activeQuery}&rdquo;. Intenta con otro término.
            </p>
            <button type="button" className="btn btn-primary" onClick={handleClearSearch}>
              Ver todos los productos
            </button>
          </div>
        </div>
      ) : (
        !error && (
          <>
            <div className="d-flex justify-content-between align-items-center mb-3 small text-secondary">
              <span>
                Mostrando <strong>{products.length}</strong> productos
                {activeQuery ? ` para "${activeQuery}"` : ''}
              </span>
              <Link to="/pedidos" className="text-decoration-none fw-semibold">
                <i className="bi bi-receipt me-1"></i>
                Pedidos registrados: {orders.length}
              </Link>
            </div>

            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4">
              {products.map((product) => (
                <div className="col" key={product.id}>
                  <ProductCard
                    product={product}
                    onAddOrder={handleAddOrder}
                    orderCountForProduct={getOrderCountForProduct(product.id)}
                  />
                </div>
              ))}
            </div>
          </>
        )
      )}
    </div>
  );
}

export default ProductsPage;
