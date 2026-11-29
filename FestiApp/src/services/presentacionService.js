import { API_BASE_URL } from "./config";

const ENDPOINT = `${API_BASE_URL}/presentaciones`;

export async function getPresentaciones() {
  const response = await fetch(ENDPOINT);
  if (!response.ok) {
    throw new Error(`Error al consultar presentaciones (HTTP ${response.status})`);
  }
  return await response.json();
}

export async function createPresentacion(presentacion) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(presentacion),
  });
  if (!response.ok) {
    throw new Error(`Error al registrar la presentación (HTTP ${response.status})`);
  }
  return await response.json();
}

export async function deletePresentacion(id) {
  const response = await fetch(`${ENDPOINT}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error(`Error al eliminar la presentación (HTTP ${response.status})`);
  }
  return await response.json();
}
