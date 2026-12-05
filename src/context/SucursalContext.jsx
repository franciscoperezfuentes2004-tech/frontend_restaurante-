import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { superAdminService } from '../api/superAdmin'

const SucursalContext = createContext(null)

const STORAGE_KEY = 'sucursal_activa_id'

export function SucursalProvider({ children }) {
  const [selectedSucursalId, setSelectedSucursalIdState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved || null
    } catch {
      return null
    }
  })

  const [sucursales, setSucursales] = useState([])
  const [loadingSucursales, setLoadingSucursales] = useState(false)

  const setSelectedSucursalId = useCallback((id) => {
    const normalized = id && id !== 'all' ? String(id) : null
    setSelectedSucursalIdState(normalized)
    try {
      if (normalized) {
        localStorage.setItem(STORAGE_KEY, normalized)
      } else {
        localStorage.removeItem(STORAGE_KEY)
      }
    } catch {
      // Ignorar errores de almacenamiento
    }
  }, [])

  const fetchSucursales = useCallback(async () => {
    setLoadingSucursales(true)
    try {
      const res = await superAdminService.getSucursales()
      setSucursales(Array.isArray(res?.data) ? res.data : [])
    } catch {
      setSucursales([])
    } finally {
      setLoadingSucursales(false)
    }
  }, [])

  useEffect(() => {
    fetchSucursales()
  }, [fetchSucursales])

  const selectedSucursal = sucursales.find((s) => String(s.id) === String(selectedSucursalId)) || null
  const isConsolidated = !selectedSucursalId

  return (
    <SucursalContext.Provider
      value={{
        selectedSucursalId,
        setSelectedSucursalId,
        selectedSucursal,
        isConsolidated,
        sucursales,
        loadingSucursales,
        refreshSucursales: fetchSucursales,
      }}
    >
      {children}
    </SucursalContext.Provider>
  )
}

export function useSucursal() {
  const ctx = useContext(SucursalContext)
  if (!ctx) {
    throw new Error('useSucursal debe usarse dentro de un SucursalProvider')
  }
  return ctx
}
