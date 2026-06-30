export default function DeleteModal({ nombre, onClose, onConfirm }) {
  return (
    <div className="modal-bg" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h3>Eliminar producto</h3>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          ¿Seguro que quieres eliminar <strong>{nombre}</strong>? Esta acción no se puede deshacer.
        </p>
        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>Cancelar</button>
          <button className="btn-danger-full" onClick={onConfirm}>Sí, eliminar</button>
        </div>
      </div>
    </div>
  )
}
