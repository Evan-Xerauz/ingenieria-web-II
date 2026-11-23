// Clave exclusiva para la persistencia simulada de pedidos en localStorage.
// Nota: Nunca se almacenan tokens ni contraseñas en localStorage.
const ORDERS_STORAGE_KEY = 'shoppanel_simulated_orders';

export const ORDER_STATUSES = ['Pendiente', 'Confirmado', 'Enviado', 'Cancelado'];

/**
 * Recupera los pedidos almacenados en localStorage.
 */
export function getStoredOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Guarda el arreglo actualizado de pedidos en localStorage y notifica a la interfaz.
 */
export function saveStoredOrders(orders) {
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  window.dispatchEvent(new Event('shoppanel-orders-updated'));
}

/**
 * Registra un nuevo pedido simulado con estado inicial "Pendiente".
 */
export function addSimulatedOrder(product) {
  const currentOrders = getStoredOrders();

  const newOrder = {
    orderId: `PED-${Date.now().toString().slice(-6)}-${Math.floor(10 + Math.random() * 90)}`,
    productId: product.id,
    title: product.title,
    thumbnail: product.thumbnail,
    price: product.price,
    category: product.category || 'General',
    status: 'Pendiente',
    createdAt: new Date().toISOString(),
  };

  const updatedOrders = [newOrder, ...currentOrders];
  saveStoredOrders(updatedOrders);
  return { newOrder, updatedOrders };
}

/**
 * Modifica el estado de un pedido existente y persiste el cambio en localStorage.
 */
export function updateSimulatedOrderStatus(orderId, newStatus) {
  if (!ORDER_STATUSES.includes(newStatus)) {
    throw new Error('Estado de pedido no permitido.');
  }

  const currentOrders = getStoredOrders();
  const updatedOrders = currentOrders.map((order) =>
    order.orderId === orderId ? { ...order, status: newStatus } : order
  );
  saveStoredOrders(updatedOrders);
  return updatedOrders;
}

/**
 * Elimina un pedido simulado por su identificador de pedido.
 */
export function removeSimulatedOrder(orderId) {
  const currentOrders = getStoredOrders();
  const updatedOrders = currentOrders.filter((order) => order.orderId !== orderId);
  saveStoredOrders(updatedOrders);
  return updatedOrders;
}
