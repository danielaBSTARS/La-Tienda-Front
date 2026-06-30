import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { productoApi } from '../services/api.js'
import ProductModal from '../components/ProductModal.jsx'
import DeleteModal from '../components/DeleteModal.jsx'
import './Productos.css'

export default function Productos() {
  const { token, nombre, logout } = useAuth()
  const navigate = useNavigate()

  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [dashMsg, setDashMsg] = useState(null) // { type, text }

  const [modalOpen, setModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)

  const [deleteTarget, setDeleteTarget] = useState(null) // { idProducto, nombre }

  const cargarProductos = useCallback(async () => {
    setLoading(true)
    setLoadError('')
    try {
      const data = await productoApi.listar(token)
      setProductos(data.response || data || [])
    } catch (err) {
      setLoadError(err.message || 'Error cargando productos. Verifica que la API esté corriendo.')
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    cargarProductos()
  }, [cargarProductos])

  function flashMsg(type, text) {
    setDashMsg({ type, text })
    setTimeout(() => setDashMsg(null), 3000)
  }

  function handleLogout() {
    logout()
    navigate('/login')
  }

  function openCreateModal() {
    setEditingProduct(null)
    setModalOpen(true)
  }

  function openEditModal(producto) {
    setEditingProduct(producto)
    setModalOpen(true)
  }

  async function handleSaveProduct(payload) {
    if (editingProduct) {
      await productoApi.editar(editingProduct.idProducto, payload, token)
      flashMsg('success', 'Producto actualizado.')
    } else {
      await productoApi.crear(payload, token)
      flashMsg('success', 'Producto creado.')
    }
    setModalOpen(false)
    cargarProductos()
  }

  async function handleConfirmDelete() {
    try {
      await productoApi.eliminar(deleteTarget.idProducto, token)
      flashMsg('success', 'Producto eliminado.')
    } catch (err) {
      flashMsg('error', err.message || 'Error al eliminar.')
    } finally {
      setDeleteTarget(null)
      cargarProductos()
    }
  }

  return (
    <div className="dash">
      <div className="topbar">
        <div className="topbar-left">
          <div className="topbar-logo">LT</div>
          <h2>La Tienda — Productos</h2>
        </div>
        <div className="topbar-right">
          <span className="user-badge">{nombre || 'Usuario'}</span>
          <button className="btn-logout" onClick={handleLogout}>Salir</button>
        </div>
      </div>

      <div className="content">
        {dashMsg && (
          <div
            style={{
              marginBottom: '12px',
              padding: '9px 12px',
              borderRadius: '6px',
              fontSize: '13px',
              background: dashMsg.type === 'success' ? 'var(--green-light)' : 'var(--red-light)',
              color: dashMsg.type === 'success' ? 'var(--green-text)' : 'var(--red)',
            }}
          >
            {dashMsg.text}
          </div>
        )}

        <div className="toolbar">
          <h3>Catálogo de productos</h3>
          <button className="btn-add" onClick={openCreateModal}>+ Nuevo producto</button>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr className="loading-row">
                  <td colSpan={7}>Cargando productos…</td>
                </tr>
              )}

              {!loading && loadError && (
                <tr className="loading-row">
                  <td colSpan={7}>{loadError}</td>
                </tr>
              )}

              {!loading && !loadError && productos.length === 0 && (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">Sin productos aún. Crea el primero.</div>
                  </td>
                </tr>
              )}

              {!loading &&
                !loadError &&
                productos.map((p) => (
                  <tr key={p.idProducto}>
                    <td style={{ color: 'var(--text-muted)' }}>{p.idProducto}</td>
                    <td style={{ fontWeight: 500 }}>{p.nombre || '—'}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{p.categoriaNombre || '—'}</td>
                    <td>${Number(p.precio || 0).toFixed(2)}</td>
                    <td>{p.stock ?? '—'}</td>
                    <td>
                      <span className={p.estado ? 'badge-active' : 'badge-inactive'}>
                        {p.estado ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        <button className="btn-icon" onClick={() => openEditModal(p)} title="Editar">
                          ✎
                        </button>
                        <button
                          className="btn-icon danger"
                          title="Eliminar"
                          onClick={() => setDeleteTarget(p)}
                        >
                          🗑
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <ProductModal
          producto={editingProduct}
          onClose={() => setModalOpen(false)}
          onSave={handleSaveProduct}
        />
      )}

      {deleteTarget && (
        <DeleteModal
          nombre={deleteTarget.nombre}
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  )
}
