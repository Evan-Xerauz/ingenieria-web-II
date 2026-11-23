import { Link } from 'react-router-dom';

/**
 * Tarjeta reutilizable de producto.
 * Recibe los datos del producto y el callback de registro de pedido mediante props.
 */
function ProductCard({ product, onAddOrder, orderCountForProduct = 0 }) {
  return (
    <div className="card h-100 sp-product-card rounded-3 overflow-hidden">
      <div className="position-relative border-bottom">
        <img
          src={product.thumbnail}
          className="card-img-top sp-product-img"
          alt={product.title}
          loading="lazy"
        />
        <span className="badge text-bg-dark position-absolute top-0 start-0 m-2 text-capitalize">
          {product.category}
        </span>
        {orderCountForProduct > 0 && (
          <span className="badge text-bg-success position-absolute top-0 end-0 m-2">
            <i className="bi bi-check-circle me-1"></i>
            En pedidos ({orderCountForProduct})
          </span>
        )}
      </div>

      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
          <h5 className="card-title fs-6 fw-bold mb-0">{product.title}</h5>
          <span className="badge text-bg-light border text-warning-emphasis flex-shrink-0">
            <i className="bi bi-star-fill text-warning me-1"></i>
            {product.rating}
          </span>
        </div>

        <p className="card-text text-secondary small sp-clamp-2 mb-3">
          {product.description}
        </p>

        <div className="mt-auto">
          <div className="d-flex align-items-baseline justify-content-between mb-3">
            <span className="fs-5 fw-bold text-primary">
              ${Number(product.price).toFixed(2)}
            </span>
            <span className="small text-muted">
              Stock: {product.stock}
            </span>
          </div>

          <div className="d-grid gap-2">
            <Link
              to={`/productos/${product.id}`}
              className="btn btn-outline-primary btn-sm"
            >
              <i className="bi bi-eye me-1"></i>
              Ver detalle
            </Link>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onAddOrder(product)}
            >
              <i className="bi bi-cart-plus me-1"></i>
              Registrar pedido
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
