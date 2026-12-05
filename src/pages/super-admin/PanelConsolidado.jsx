import { useEffect, useState } from 'react'
import { DollarSign, ShoppingBag, Building2, AlertTriangle, Database } from 'lucide-react'
import { useSucursal } from '../../context/SucursalContext'
import { superAdminService, EMPTY_CONSOLIDATED_METRICS } from '../../api/superAdmin'

export default function PanelConsolidado() {
  const { selectedSucursalId, isConsolidated, selectedSucursal } = useSucursal()
  const [metrics, setMetrics] = useState(EMPTY_CONSOLIDATED_METRICS)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      try {
        const res = await superAdminService.getConsolidatedMetrics(selectedSucursalId)
        if (active && res) {
          setMetrics({
            ventasGlobales: res.ventasGlobales ?? 0,
            pedidosTotales: res.pedidosTotales ?? 0,
            sucursalesActivas: res.sucursalesActivas ?? 0,
            alertasOperativas: res.alertasOperativas ?? 0,
            resumenPorSucursal: Array.isArray(res.resumenPorSucursal) ? res.resumenPorSucursal : [],
            actividadReciente: Array.isArray(res.actividadReciente) ? res.actividadReciente : [],
          })
        }
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [selectedSucursalId])

  const kpis = [
    {
      label: 'Ventas Globales',
      value: `$${Number(metrics.ventasGlobales || 0).toFixed(2)}`,
      icon: DollarSign,
      hint: 'Sin datos / Pendiente de conexión',
    },
    {
      label: 'Pedidos Totales',
      value: String(metrics.pedidosTotales ?? 0),
      icon: ShoppingBag,
      hint: 'Sin datos / Pendiente de conexión',
    },
    {
      label: 'Sucursales Activas',
      value: String(metrics.sucursalesActivas ?? 0),
      icon: Building2,
      hint: 'Sin datos / Pendiente de conexión',
    },
    {
      label: 'Alertas Operativas',
      value: String(metrics.alertasOperativas ?? 0),
      icon: AlertTriangle,
      hint: 'Sin datos / Pendiente de conexión',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-theme-text">Panel Consolidado</h1>
          <p className="text-sm text-theme-text-muted">
            {isConsolidated
              ? 'Resumen general de todas las sucursales.'
              : `Resumen filtrado para: ${selectedSucursal?.nombre || `Sucursal #${selectedSucursalId}`}`}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-theme-surface border border-theme-border-subtle text-theme-text-muted self-start">
          <Database className="w-3.5 h-3.5 text-amber-400" />
          {loading ? 'Consultando...' : 'Pendiente de conexión al backend'}
        </span>
      </div>

      {/* KPIs en cero / estado vacío */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(({ label, value, icon: Icon, hint }) => (
          <div
            key={label}
            className="p-5 rounded-2xl bg-theme-surface border border-theme-border-subtle flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-theme-text-muted uppercase tracking-wider">
                {label}
              </span>
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-theme-text">{value}</p>
              <p className="text-[11px] text-theme-text-muted mt-1">{hint}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Bloques de resumen en estado vacío */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="p-6 rounded-2xl bg-theme-surface border border-theme-border-subtle">
          <h2 className="text-base font-semibold text-theme-text mb-4">
            Desempeño por Sucursal
          </h2>
          {metrics.resumenPorSucursal.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-center border border-dashed border-theme-border-subtle rounded-xl">
              <Building2 className="w-8 h-8 text-theme-text-muted mb-2 opacity-60" />
              <p className="text-sm font-medium text-theme-text">Sin datos disponibles</p>
              <p className="text-xs text-theme-text-muted mt-1 max-w-xs">
                Los indicadores por sucursal se mostrarán aquí cuando el backend esté conectado.
              </p>
            </div>
          ) : null}
        </section>

        <section className="p-6 rounded-2xl bg-theme-surface border border-theme-border-subtle">
          <h2 className="text-base font-semibold text-theme-text mb-4">
            Alertas y Eventos Globales
          </h2>
          {metrics.actividadReciente.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-center border border-dashed border-theme-border-subtle rounded-xl">
              <AlertTriangle className="w-8 h-8 text-theme-text-muted mb-2 opacity-60" />
              <p className="text-sm font-medium text-theme-text">Sin alertas registradas</p>
              <p className="text-xs text-theme-text-muted mt-1 max-w-xs">
                Las alertas operativas multi-sucursal aparecerán aquí al conectarse con el servidor.
              </p>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  )
}
