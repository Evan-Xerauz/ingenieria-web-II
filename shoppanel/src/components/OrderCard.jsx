import { Link } from 'react-router-dom';
import { ORDER_STATUSES } from '../services/ordersStorageService.js';

const STATUS_BADGE_MAP = {
  Pendiente: 'text-bg-warning text-dark',
  Confirmado: 'text-bg-primary',
  Enviado: 'text-bg-success',
  Cancelado: 'text-bg-danger',
};

/**
 * Tarjeta reutilizable para visualizar un pedido simulado y modificar su estado.
 * Recibe los datos del pedido y los manejadores de eventos mediante props.
 */
function OrderCard({ order, onStatusChange, onRemove }) {
  const badgeClass = STATUS_BADGE_MAP[order.status] || 'text-bg-secondary';
  const formattedDate = new Date(order.createdAt).toLocaleString('es-CO', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div className="card border shadow-sm rounded-3">
      <div className="card-body">
        <div className="row align-items-center g-3">
          <div className="col-auto">
            <img
              src={order.thumbnail}
              alt={order.title}
              className="sp-order-thumb"
            />
          </div>

          <div className="col-12 col-md">
            <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
              <span className="badge text-bg-light border text-secondary">
                {order.orderId}
              </span>
              <span className={`badge ${badgeClass}`}>{order.status}</span>
              <span className="small text-muted">
                Producto #{order.productId}
              </span>
            </div>

            <h5 className="fs-6 fw-bold mb-1">
              <Link
                to={`/productos/${order.productId}`}
                className="text-decoration-none text-dark"
              >
                {order.title}
              </Link>
            </h5>

            <div className="d-flex flex-wrap gap-3 small text-secondary">
              <span>
                <i className="bi bi-tag me-1"></i>
                Precio: <strong className="text-primary">${Number(order.price).toFixed(2)}</strong>
              </span>
              <span>
                <i className="bi bi-clock me-1"></i>
                Registrado: {formattedDate}
              </span>
            </div>
          </div>

          <div className="col-12 col-md-auto">
            <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-2">
              <div>
                <label
                  htmlFor={`status-${order.orderId}`}
                  className="form-label small text-secondary mb-1 d-block"
                >
                  Cambiar estado:
                </label>
                <select
                  id={`status-${order.orderId}`}
                  className="form-select form-select-sm"
                  value={order.status}
                  onChange={(e) => onStatusChange(order.orderId, e.target.value)}
                >
                  {ORDER_STATUSES.map((statusOption) => (
                    <option key={statusOption} value={statusOption}>
                      {statusOption}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="btn btn-outline-danger btn-sm align-self-sm-end mt-sm-0 mt-1"
                title="Eliminar pedido"
                onClick={() => onRemove(order.orderId)}
              >
                <i className="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderCard;
