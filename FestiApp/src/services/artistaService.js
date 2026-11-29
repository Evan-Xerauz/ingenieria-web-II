import { API_BASE_URL } from "./config";

const ENDPOINT = `${API_BASE_URL}/artistas`;

export async function getArtistas() {
  const response = await fetch(ENDPOINT);
  if (!response.ok) {
    throw new Error(`Error al consultar artistas (HTTP ${response.status})`);
  }
  return await response.json();
}

export async function createArtista(artista) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(artista),
  });
  if (!response.ok) {
    throw new Error(`Error al registrar el artista (HTTP ${response.status})`);
  }
  return await response.json();
}
