const DUMMYJSON_BASE_URL = 'https://dummyjson.com/products';

/**
 * Consulta el listado general de productos desde DummyJSON mediante HTTP GET (fetch).
 */
export async function fetchProducts(limit = 30) {
  let response;
  try {
    response = await fetch(`${DUMMYJSON_BASE_URL}?limit=${limit}`, {
      method: 'GET',
    });
  } catch {
    throw new Error(
      'No se pudo establecer conexión con DummyJSON. Verifica tu conexión a internet e intenta nuevamente.'
    );
  }

  if (!response.ok) {
    throw new Error(`Error al consultar los productos (código HTTP ${response.status}).`);
  }

  const data = await response.json();
  return Array.isArray(data.products) ? data.products : [];
}

/**
 * Busca productos por término usando el endpoint de búsqueda de DummyJSON.
 */
export async function searchProducts(query) {
  const cleanQuery = query.trim();
  if (!cleanQuery) {
    return fetchProducts();
  }

  let response;
  try {
    response = await fetch(
      `${DUMMYJSON_BASE_URL}/search?q=${encodeURIComponent(cleanQuery)}`,
      { method: 'GET' }
    );
  } catch {
    throw new Error(
      'No se pudo realizar la búsqueda en DummyJSON. Verifica tu conexión a internet.'
    );
  }

  if (!response.ok) {
    throw new Error(`Error al buscar productos (código HTTP ${response.status}).`);
  }

  const data = await response.json();
  return Array.isArray(data.products) ? data.products : [];
}

/**
 * Consulta el detalle de un producto específico por su ID en DummyJSON.
 * Distingue cuando un producto no existe (HTTP 404) de otros errores de red.
 */
export async function fetchProductById(id) {
  // Validación previa para evitar consultas con identificadores inválidos
  if (!id || !/^\d+$/.test(String(id))) {
    const notFoundError = new Error('El identificador del producto no es válido o no existe.');
    notFoundError.code = 'NOT_FOUND';
    throw notFoundError;
  }

  let response;
  try {
    response = await fetch(`${DUMMYJSON_BASE_URL}/${id}`, {
      method: 'GET',
    });
  } catch {
    throw new Error(
      'Error de conexión al consultar el detalle del producto. Intenta nuevamente.'
    );
  }

  if (response.status === 404) {
    const notFoundError = new Error(`No se encontró ningún producto con el identificador #${id}.`);
    notFoundError.code = 'NOT_FOUND';
    throw notFoundError;
  }

  if (!response.ok) {
    throw new Error(`Error al consultar el producto (código HTTP ${response.status}).`);
  }

  return response.json();
}
