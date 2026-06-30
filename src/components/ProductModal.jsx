import { useState, useEffect } from 'react'

export default function ProductModal({ producto, onClose, onSave }) {
  const [nombre, setNombre] = useState('')
  const [precio, setPrecio] = useState('')
  const [stock, setStock] = useState('')
  const [idCategoria, setIdCategoria] = useState('')
  const [estado, setEstado] = useState('true')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (producto) {
      setNombre(producto.nombre || '')
      setPrecio(producto.precio ?? '')
      setStock(producto.stock ?? '')
      setIdCategoria(producto.idCategoria ?? 1)
      setEstado(String(producto.estado))
    } else {
      setNombre('')
      setPrecio('')
      setStock('')
      setIdCategoria('')
      setEstado('true')
    }
  }, [producto])

  async function handleSave() {
    setError('')
    if (!nombre.trim()) {
      setError('El nombre es obligatorio.')
      return
    }
    setSaving(true)
    try {
      await onSave({
        nombre: nombre.trim(),
        precio: parseFloat(precio) || 0,
        stock: parseInt(stock) || 0,
        idCategoria: parseInt(idCategoria) || 1,
        estado: estado === 'true',
      })
    } catch (err) {
      setError(err.message || 'Error al guardar.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="modal-bg" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h3>{producto ? 'Editar producto' : 'Nuevo producto'}</h3>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        {error && <div className="msg error" style={{ marginBottom: '1rem', padding: '8px 12px', borderRadius: '6px', fontSize: '13px', background: 'var(--red-light)', color: 'var(--red)' }}>{error}</div>}

        <div className="field">
          <label>Nombre</label>
          <input
            type="text"
            placeholder="Ej: Camiseta azul"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="field-row">
          <div className="field">
            <label>Precio</label>
            <input
              type="number"
              step="0.01"
              placeholder="0.00"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
            />
          </div>
          <div className="field">
            <label>Stock</label>
            <input
              type="number"
              placeholder="0"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
            />
          </div>
        </div>

        <div className="field">
          <label>ID Categoría</label>
          <input
            type="number"
            placeholder="1"
            value={idCategoria}
            onChange={(e) => setIdCategoria(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Estado</label>
          <select value={estado} onChange={(e) => setEstado(e.target.value)}>
            <option value="true">Activo</option>
            <option value="false">Inactivo</option>
          </select>
        </div>

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>Cancelar</button>
          <button className="btn-save" onClick={handleSave} disabled={saving}>
            {saving ? 'Guardando…' : 'Guardar'}
          </button>
        </div>
      </div>
    </div>
  )
}
