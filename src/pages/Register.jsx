import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { authApi } from '../services/api.js'
import './Auth.css'

const ROLE_OPTIONS = [
  { id: 1, label: 'Cliente' },
  { id: 2, label: 'Admin' },
]

export default function Register() {
  const [tipoDoc, setTipoDoc] = useState('CC')
  const [nroDoc, setNroDoc] = useState('')
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [roles, setRoles] = useState([1])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  function toggleRole(id) {
    setRoles((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    )
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')
    if (!nroDoc || !nombre || !email || !password) {
      setError('Completa todos los campos.')
      return
    }
    if (!roles.length) {
      setError('Selecciona al menos un rol.')
      return
    }
    setLoading(true)
    try {
      await authApi.registrar({ tipoDoc, nroDoc, nombre, email, password, roles })
      setSuccess('¡Cuenta creada! Redirigiendo al login…')
      setTimeout(() => navigate('/login'), 1200)
    } catch (err) {
      setError(err.message || 'Error al registrar.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-icon">LT</div>
          <h1>La Tienda</h1>
        </div>

        <h2>Crear cuenta</h2>
        <p className="auth-sub">Regístrate para empezar a gestionar productos.</p>

        {error && <div className="msg error">{error}</div>}
        {success && <div className="msg success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="field-row">
            <div className="field">
              <label htmlFor="tipoDoc">Tipo doc.</label>
              <select id="tipoDoc" value={tipoDoc} onChange={(e) => setTipoDoc(e.target.value)}>
                <option value="CC">CC</option>
                <option value="TI">TI</option>
                <option value="CE">CE</option>
                <option value="PAS">Pasaporte</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="nroDoc">Nro. documento</label>
              <input
                id="nroDoc"
                type="text"
                placeholder="1234567890"
                value={nroDoc}
                onChange={(e) => setNroDoc(e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="nombre">Nombre completo</label>
            <input
              id="nombre"
              type="text"
              placeholder="Tu nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="reg-email">Correo electrónico</label>
            <input
              id="reg-email"
              type="email"
              placeholder="correo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="field">
            <label htmlFor="reg-password">Contraseña</label>
            <input
              id="reg-password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
            />
          </div>

          <div className="field">
            <label>Roles</label>
            <div className="roles-row">
              {ROLE_OPTIONS.map((r) => (
                <div
                  key={r.id}
                  className={`role-chip ${roles.includes(r.id) ? 'selected' : ''}`}
                  onClick={() => toggleRole(r.id)}
                >
                  {r.label} ({r.id})
                </div>
              ))}
            </div>
            <p className="hint">Ajusta los IDs según tu tabla de roles si es necesario.</p>
          </div>

          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? 'Creando…' : 'Crear cuenta'}
          </button>
        </form>

        <p className="auth-switch">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </div>
    </div>
  )
}
