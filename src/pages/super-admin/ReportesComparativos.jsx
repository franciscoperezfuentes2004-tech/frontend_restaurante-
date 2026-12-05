import { useState } from 'react'
import { BarChart3, Calendar, Filter, Table2 } from 'lucide-react'
import { useSucursal } from '../../context/SucursalContext'
import { superAdminService } from '../../api/superAdmin'

export default function ReportesComparativos() {
  const { sucursales } = useSucursal()
  const [filters, setFilters] = useState({
    fechaInicio: '',
    fechaFin: '',
    sucursalIds: [],
    tipoReporte: 'ventas',
  })
  const [reportData, setReportData] = useState({ series: [], rows: [] })
  const [loading, setLoading] = useState(false)

  const handleGenerate = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await superAdminService.getComparativeReports(filters)
      setReportData({
        series: Array.isArray(res?.series) ? res.series : [],
        rows: Array.isArray(res?.rows) ? res.rows : [],
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-theme-text">Reportes Comparativos</h1>
        <p className="text-sm text-theme-text-muted">
          Compara el rendimiento entre sucursales por rango de fechas y tipo de métrica.
        </p>
      </div>

      {/* Filtros */}
      <form
        onSubmit={handleGenerate}
        className="p-5 rounded-2xl bg-theme-surface border border-theme-border-subtle grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
      >
        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-theme-text-muted mb-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Fecha inicio</span>
          </label>
          <input
            type="date"
            value={filters.fechaInicio}
            onChange={(e) => setFilters({ ...filters, fechaInicio: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-theme-bg border border-theme-border-subtle text-sm text-theme-text focus:outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-theme-text-muted mb-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Fecha fin</span>
          </label>
          <input
            type="date"
            value={filters.fechaFin}
            onChange={(e) => setFilters({ ...filters, fechaFin: e.target.value })}
            className="w-full px-3 py-2 rounded-xl bg-theme-bg border border-theme-border-subtle text-sm text-theme-text focus:outline-none focus:border-amber-500"
          />
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-theme-text-muted mb-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Sucursales a comparar</span>
          </label>
          <select
            value={filters.sucursalIds[0] || 'all'}
            onChange={(e) =>
              setFilters({
                ...filters,
                sucursalIds: e.target.value === 'all' ? [] : [e.target.value],
              })
            }
            className="w-full px-3 py-2 rounded-xl bg-theme-bg border border-theme-border-subtle text-sm text-theme-text focus:outline-none focus:border-amber-500"
          >
            <option value="all">Todas las sucursales</option>
            {sucursales.map((s) => (
              <option key={s.id} value={String(s.id)}>
                {s.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2">
          <div className="flex-1">
            <label className="block text-xs font-medium text-theme-text-muted mb-1">
              Tipo de reporte
            </label>
            <select
              value={filters.tipoReporte}
              onChange={(e) => setFilters({ ...filters, tipoReporte: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-theme-bg border border-theme-border-subtle text-sm text-theme-text focus:outline-none focus:border-amber-500"
            >
              <option value="ventas">Ventas</option>
              <option value="pedidos">Pedidos</option>
              <option value="ticket_promedio">Ticket Promedio</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="self-end px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer disabled:opacity-50"
          >
            {loading ? '...' : 'Aplicar'}
          </button>
        </div>
      </form>

      {/* Área de Gráfica (Empty State) */}
      <section className="p-6 rounded-2xl bg-theme-surface border border-theme-border-subtle">
        <h2 className="text-base font-semibold text-theme-text mb-4">
          Gráfica Comparativa
        </h2>
        {reportData.series.length === 0 ? (
          <div className="py-14 flex flex-col items-center justify-center text-center border border-dashed border-theme-border-subtle rounded-xl">
            <BarChart3 className="w-9 h-9 text-theme-text-muted mb-2.5 opacity-60" />
            <p className="text-sm font-semibold text-theme-text">
              Sin datos para graficar
            </p>
            <p className="text-xs text-theme-text-muted mt-1 max-w-sm">
              Pendiente de conexión al backend. Aquí se renderizará la comparativa visual entre sucursales.
            </p>
          </div>
        ) : null}
      </section>

      {/* Área de Tabla (Empty State) */}
      <section className="p-6 rounded-2xl bg-theme-surface border border-theme-border-subtle">
        <h2 className="text-base font-semibold text-theme-text mb-4">
          Detalle Comparativo
        </h2>
        {reportData.rows.length === 0 ? (
          <div className="py-12 flex flex-col items-center justify-center text-center border border-dashed border-theme-border-subtle rounded-xl">
            <Table2 className="w-8 h-8 text-theme-text-muted mb-2 opacity-60" />
            <p className="text-sm font-semibold text-theme-text">
              Tabla comparativa vacía
            </p>
            <p className="text-xs text-theme-text-muted mt-1 max-w-sm">
              Los resultados tabulares por sucursal aparecerán aquí al conectarse con el servidor.
            </p>
          </div>
        ) : null}
      </section>
    </div>
  )
}
