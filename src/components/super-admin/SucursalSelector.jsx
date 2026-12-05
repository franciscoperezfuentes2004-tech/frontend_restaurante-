import { Building2, Globe } from 'lucide-react'
import { useSucursal } from '../../context/SucursalContext'

/**
 * Selector reutilizable de sucursal para el entorno Super Admin.
 * Permite alternar entre "Todas las sucursales (Consolidado)" o una sucursal específica,
 * sincronizando el estado global y el header X-Sucursal-ID en localStorage.
 */
export default function SucursalSelector({ className = '' }) {
  const {
    selectedSucursalId,
    setSelectedSucursalId,
    sucursales,
    loadingSucursales,
    isConsolidated,
  } = useSucursal()

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-theme-surface border border-theme-border-subtle shadow-sm">
        {isConsolidated ? (
          <Globe className="w-4 h-4 text-amber-400 shrink-0" />
        ) : (
          <Building2 className="w-4 h-4 text-brand-400 shrink-0" />
        )}
        <select
          aria-label="Selector de sucursal"
          value={selectedSucursalId || 'all'}
          onChange={(e) => setSelectedSucursalId(e.target.value === 'all' ? null : e.target.value)}
          disabled={loadingSucursales}
          className="bg-transparent text-xs sm:text-sm font-medium text-theme-text focus:outline-none cursor-pointer pr-2"
        >
          <option value="all" className="bg-theme-surface text-theme-text">
            Todas las sucursales (Consolidado)
          </option>
          {sucursales.map((sucursal) => (
            <option
              key={sucursal.id}
              value={String(sucursal.id)}
              className="bg-theme-surface text-theme-text"
            >
              {sucursal.nombre} {sucursal.codigo ? `(${sucursal.codigo})` : ''}
            </option>
          ))}
        </select>
      </div>

      {sucursales.length === 0 && !loadingSucursales && (
        <span className="hidden md:inline-flex items-center px-2 py-1 rounded-lg text-[11px] font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
          Sin sucursales cargadas
        </span>
      )}
    </div>
  )
}
