import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ORDER_STATUSES,
  getStoredOrders,
  removeSimulatedOrder,
  updateSimulatedOrderStatus,
} from '../services/ordersStorageService.js';
import OrderCard from '../components/OrderCard.jsx';

/**
 * Vista de gestión de pedidos simulados.
 * Consulta y persiste los pedidos en localStorage, permitiendo filtrar y cambiar su estado.
 */
function OrdersPage() {
  const [orders, setOrders] = useState(() => getStoredOrders());
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [feedback, setFeedback] = useState('');

  function handleStatusChange(orderId, newStatus) {
    const updated = updateSimulatedOrderStatus(orderId, newStatus);
    setOrders(updated);
    setFeedback(`El estado del pedido ${orderId} se actualizó a "${newStatus}".`);
  }

  function handleRemoveOrder(orderId) {
    const updated = removeSimulatedOrder(orderId);
    setOrders(updated);
    setFeedback(`El pedido ${orderId} fue eliminado de tu lista.`);
  }

  const filteredOrders =
    statusFilter === 'Todos'
      ? orders
      : orders.filter((order) => order.status === statusFilter);

  const totalAmount = orders
    .filter((order) => order.status !== 'Cancelado')
    .reduce((sum, order) => sum + Number(order.price || 0), 0);

  const countByStatus = (status) =>
    orders.filter((order) => order.status === status).length;

  return (
    <div>
      {/* Encabezado */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <span className="badge text-bg-primary bg-opacity-10 text-primary mb-2">
            Persistencia Local &bull; localStorage
          </span>
          <h1 className="h3 fw-bold mb-1">Mis Pedidos Registrados</h1>
          <p className="text-secondary mb-0">
            Consulta tus productos seleccionados y actualiza el estado de cada pedido.
          </p>
        </div>

        <Link to="/productos" className="btn btn-primary flex-shrink-0">
          <i className="bi bi-plus-circle me-1"></i>
          Agregar más productos
        </Link>
      </div>

      {/* Tarjetas de resumen */}
      <div className="row row-cols-2 row-cols-md-5 g-3 mb-4">
        <div className="col">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body py-3">
              <span className="small text-secondary d-block">Total pedidos</span>
              <span className="fs-4 fw-bold">{orders.length}</span>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body py-3">
              <span className="small text-warning-emphasis d-block">Pendientes</span>
              <span className="fs-4 fw-bold text-warning-emphasis">{countByStatus('Pendiente')}</span>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body py-3">
              <span className="small text-primary d-block">Confirmados</span>
              <span className="fs-4 fw-bold text-primary">{countByStatus('Confirmado')}</span>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body py-3">
              <span className="small text-success d-block">Enviados</span>
              <span className="fs-4 fw-bold text-success">{countByStatus('Enviado')}</span>
            </div>
          </div>
        </div>
        <div className="col-12 col-md">
          <div className="card border-0 shadow-sm h-100 bg-primary text-white">
            <div className="card-body py-3">
              <span className="small text-white-50 d-block">Total activo</span>
              <span className="fs-4 fw-bold">${totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mensaje de confirmación */}
      {feedback && (
        <div className="alert alert-info alert-dismissible fade show shadow-sm" role="alert">
          <i className="bi bi-info-circle-fill me-2"></i>
          {feedback}
          <button
            type="button"
            className="btn-close"
            aria-label="Cerrar"
            onClick={() => setFeedback('')}
          ></button>
        </div>
      )}

      {/* Validación de lista vacía */}
      {orders.length === 0 ? (
        <div className="card border-0 shadow-sm text-center py-5">
          <div className="card-body">
            <i className="bi bi-cart-x fs-1 text-secondary mb-3 d-block"></i>
            <h2 className="h5 fw-bold">Aún no tienes pedidos registrados</h2>
            <p className="text-secondary mb-4">
              Explora el catálogo de productos y selecciona uno o varios para registrar tu primer pedido simulado.
            </p>
            <Link to="/productos" className="btn btn-primary">
              <i className="bi bi-grid me-1"></i>
              Ir al catálogo de productos
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Filtros por estado */}
          <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
            <span className="small text-secondary fw-semibold me-1">Filtrar por estado:</span>
            {['Todos', ...ORDER_STATUSES].map((status) => (
              <button
                key={status}
                type="button"
                className={`btn btn-sm rounded-pill ${
                  statusFilter === status ? 'btn-primary' : 'btn-outline-secondary'
                }`}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>

          {filteredOrders.length === 0 ? (
            <div className="alert alert-light border text-center py-4">
              No hay pedidos en estado <strong>{statusFilter}</strong>.
            </div>
          ) : (
            <div className="d-flex flex-column gap-3">
              {filteredOrders.map((order) => (
                <OrderCard
                  key={order.orderId}
                  order={order}
                  onStatusChange={handleStatusChange}
                  onRemove={handleRemoveOrder}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default OrdersPage;
