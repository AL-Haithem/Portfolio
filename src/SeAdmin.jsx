import { useEffect, useState } from 'react'
import { API_BASE } from './api.js'
import AdminLogin from './CompJSX/AdminLogin.jsx'
import './CompCss/SeAdmin.css'

export default function SeAdmin() {
  const [checking, setChecking] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)

  useEffect(() => {
    let active = true

    fetch(`${API_BASE}/api/vv/adm/`, { credentials: 'include' })
      .then((response) => {
        if (active) setAuthenticated(response.ok)
      })
      .catch(() => {
        if (active) setAuthenticated(false)
      })
      .finally(() => {
        if (active) setChecking(false)
      })

    return () => {
      active = false
    }
  }, [])

  if (checking) return null
  if (!authenticated) return <AdminLogin redirectTo="/se" />

  return <main className="se-admin-panel" aria-label="Admin panel" />
}
