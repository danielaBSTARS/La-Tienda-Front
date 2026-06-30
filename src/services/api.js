// La app usa el proxy de Vite: las peticiones a /api se redirigen a tu API en
// https://localhost:50627 (configurado en vite.config.js). Cambia ese puerto
// si tu API corre en otro distinto.

const API_BASE = '/api'

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  let data = null
  try {
    data = await res.json()
  } catch {
    // respuesta sin cuerpo JSON
  }

  if (!res.ok) {
    const msg = data?.msj || data?.message || `Error ${res.status}`
    throw new Error(msg)
  }

  return data
}

export const authApi = {
  login: (email, password) =>
    request('/Auth/login', { method: 'POST', body: { email, password } }),
  registrar: (payload) =>
    request('/Auth/Registrar', { method: 'POST', body: payload }),
}

export const productoApi = {
  listar: (token) => request('/Producto/Lista', { token }),
  crear: (payload, token) =>
    request('/Producto/Guardar', { method: 'POST', body: payload, token }),
  editar: (id, payload, token) =>
    request(`/Producto/Editar/${id}`, { method: 'PUT', body: payload, token }),
  eliminar: (id, token) =>
    request(`/Producto/Eliminar/${id}`, { method: 'DELETE', token }),
}
