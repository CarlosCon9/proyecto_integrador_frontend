const API_URL = "http://localhost:3000";

export async function apiFetch(endpoint, method, body, token) {
  const headers = {
    "Content-Type": "application/json",
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  //hacer la peticion
  const response = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });
  //manejar la respuesta
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Error en la solicitud");
  }

  return await response.json();
}
