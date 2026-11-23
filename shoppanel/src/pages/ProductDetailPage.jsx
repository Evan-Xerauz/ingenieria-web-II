import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { fetchProductById } from '../services/productsService.js';
import { addSimulatedOrder } from '../services/ordersStorageService.js';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import ErrorAlert from '../components/ErrorAlert.jsx';

/**
 * Vista de detalle de un producto consultado mediante ruta dinámica (/productos/:id).
 * Maneja estado de carga, producto inexistente, errores de API y registro simulado de pedido.
 */
function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState('');
  const [orderFeedback, setOrderFeedback] = useState(null);

  async function loadDetail() {
    setLoading(true);
    setError('');
    setNotFound(false);

    try {
      const data = await fetchProductById(id);
      setProduct(data);
      setSelectedImage(data.thumbnail || data.images?.[0] || '');
    } catch (err) {
      if (err.code === 'NOT_FOUND') {
        setNotFound(true);
      } else {
        setError(err.message || 'No fue posible cargar el detalle del producto.');
      }
      setProduct(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDetail();
  }, [id]);

  function handleRegisterOrder() {
    if (!product) return;
    const { newOrder } = addSimulatedOrder(product);
    setOrderFeedback(newOrder);
  }

  return (
    <div>
      <div className="mb-3">
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          onClick={() => navigate('/productos')}
        >
          <i className="bi bi-arrow-left me-1"></i>
          Volver al catálogo
        </button>
      </div>

      {loading && <LoadingSpinner message={`Cargando detalle del producto #${id}...`} />}

      {!loading && notFound && (
        <div className="card border-0 shadow-sm text-center py-5">
          <div className="card-body">
            <i className="bi bi-box-seam fs-1 text-warning mb-3 d-block"></i>
            <h1 className="h4 fw-bold">Producto no encontrado</h1>
            <p className="text-secondary mb-4">
              El producto con identificador <strong>#{id}</strong> no existe en el catálogo de DummyJSON.
            </p>
            <Link to="/productos" className="btn btn-primary">
              <i className="bi bi-grid me-1"></i>
              Explorar productos disponibles
            </Link>
          </div>
        </div>
      )}

      {!loading && error && (
        <ErrorAlert
          title="No se pudo obtener el producto"
          message={error}
          onRetry={loadDetail}
        />
      )}

      {!loading && product && (
        <>
          {orderFeedback && (
            <div className="alert alert-success d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 shadow-sm">
              <div>
                <i className="bi bi-check-circle-fill me-2"></i>
                Pedido <strong>{orderFeedback.orderId}</strong> creado con estado{' '}
                <span className="badge text-bg-warning text-dark">Pendiente</span>.
              </div>
              <Link to="/pedidos" className="btn btn-success btn-sm">
                Ver en Mis Pedidos
              </Link>
            </div>
          )}

          <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
            <div className="card-body p-4 p-lg-5">
              <div className="row g-4 align-items-start">
                <div className="col-12 col-lg-5">
                  <div className="border rounded-3 p-3 bg-white text-center mb-3">
                    <img
                      src={selectedImage || product.thumbnail}
                      alt={product.title}
                      className="sp-detail-img"
                    />
                  </div>

                  {Array.isArray(product.images) && product.images.length > 1 && (
                    <div className="d-flex flex-wrap gap-2">
                      {product.images.slice(0, 4).map((imgUrl, index) => (
                        <button
                          key={imgUrl + index}
                          type="button"
                          className={`btn p-1 border rounded-2 bg-white ${
                            selectedImage === imgUrl ? 'border-primary border-2' : ''
                          }`}
                          onClick={() => setSelectedImage(imgUrl)}
                        >
                          <img
                            src={imgUrl}
                            alt={`${product.title} vista ${index + 1}`}
                            style={{ width: '56px', height: '56px', objectFit: 'contain' }}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="col-12 col-lg-7">
                  <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                    <span className="badge text-bg-dark text-capitalize">{product.category}</span>
                    {product.brand && (
                      <span className="badge text-bg-light border text-dark">
                        Marca: {product.brand}
                      </span>
                    )}
                    <span className="badge text-bg-light border text-secondary">
                      ID #{product.id}
                    </span>
                  </div>

                  <h1 className="h2 fw-bold mb-2">{product.title}</h1>

                  <div className="d-flex align-items-center gap-3 mb-3">
                    <span className="fs-3 fw-bold text-primary">
                      ${Number(product.price).toFixed(2)}
                    </span>
                    {product.discountPercentage > 0 && (
                      <span className="badge text-bg-success">
                        -{product.discountPercentage}% dto.
                      </span>
                    )}
                    <span className="text-secondary small">
                      <i className="bi bi-star-fill text-warning me-1"></i>
                      <strong>{product.rating}</strong> / 5
                    </span>
                  </div>

                  <p className="text-secondary lh-lg mb-4">{product.description}</p>

                  <div className="row g-2 mb-4 small">
                    <div className="col-6 col-sm-4">
                      <div className="p-2 bg-light rounded-3 border">
                        <span className="text-muted d-block">Disponibilidad</span>
                        <strong>{product.stock} unidades</strong>
                      </div>
                    </div>
                    <div className="col-6 col-sm-4">
                      <div className="p-2 bg-light rounded-3 border">
                        <span className="text-muted d-block">SKU</span>
                        <strong>{product.sku || `SP-${product.id}`}</strong>
                      </div>
                    </div>
                    <div className="col-12 col-sm-4">
                      <div className="p-2 bg-light rounded-3 border">
                        <span className="text-muted d-block">Garantía</span>
                        <strong>{product.warrantyInformation || 'Estándar'}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn btn-primary px-4 py-2 fw-semibold"
                      onClick={handleRegisterOrder}
                    >
                      <i className="bi bi-cart-plus me-2"></i>
                      Registrar como pedido (Pendiente)
                    </button>
                    <Link to="/pedidos" className="btn btn-outline-primary px-4 py-2">
                      <i className="bi bi-receipt me-2"></i>
                      Ir a Mis Pedidos
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default ProductDetailPage;
