import { useState } from 'react'
import { Building2, Plus, X, Edit2 } from 'lucide-react'
import { useSucursal } from '../../context/SucursalContext'
import { superAdminService } from '../../api/superAdmin'

const INITIAL_FORM = {
  nombre: '',
  codigo: '',
  ubicacion: '',
  estado: 'activa',
}

export default function GestionSucursales() {
  const { sucursales, loadingSucursales, refreshSucursales } = useSucursal()
  const [modalOpen, setModalOpen] = useState(false)
  const [editingSucursal, setEditingSucursal] = useState(null)
  const [form, setForm] = useState(INITIAL_FORM)
  const [saving, setSaving] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const openCreateModal = () => {
    setEditingSucursal(null)
    setForm(INITIAL_FORM)
    setFeedback(null)
    setModalOpen(true)
  }

  const openEditModal = (sucursal) => {
    setEditingSucursal(sucursal)
    setForm({
      nombre: sucursal?.nombre || '',
      codigo: sucursal?.codigo || '',
      ubicacion: sucursal?.ubicacion || '',
      estado: sucursal?.estado || 'activa',
    })
    setFeedback(null)
    setModalOpen(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setFeedback(null)
    try {
      const res = editingSucursal
        ? await superAdminService.updateSucursal(editingSucursal.id, form)
        : await superAdminService.createSucursal(form)

      if (res?.pendingConnection) {
        setFeedback('Estructura lista: pendiente de conexión al endpoint del backend.')
      } else {
        setModalOpen(false)
        await refreshSucursales()
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-theme-text">Gestión de Sucursales</h1>
          <p className="text-sm text-theme-text-muted">
            Administra el catálogo de sucursales del grupo restaurantero.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Nueva Sucursal</span>
        </button>
      </div>

      {/* Tabla vacía con columnas base */}
      <div className="rounded-2xl bg-theme-surface border border-theme-border-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-theme-border-subtle text-xs uppercase tracking-wider text-theme-text-muted bg-theme-bg/40">
                <th className="py-3.5 px-4 font-semibold">Nombre</th>
                <th className="py-3.5 px-4 font-semibold">Código</th>
                <th className="py-3.5 px-4 font-semibold">Ubicación</th>
                <th className="py-3.5 px-4 font-semibold">Estado</th>
                <th className="py-3.5 px-4 font-semibold text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-theme-border-subtle text-sm">
              {sucursales.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-14 px-4 text-center">
                    <div className="flex flex-col items-center justify-center max-w-sm mx-auto">
                      <Building2 className="w-9 h-9 text-theme-text-muted mb-2.5 opacity-60" />
                      <p className="text-sm font-semibold text-theme-text">
                        {loadingSucursales
                          ? 'Cargando sucursales...'
                          : 'No hay sucursales registradas'}
                      </p>
                      <p className="text-xs text-theme-text-muted mt-1">
                        Sin datos / Pendiente de conexión al backend. Puedes probar la estructura del formulario con "Nueva Sucursal".
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                sucursales.map((sucursal) => (
                  <tr key={sucursal.id} className="hover:bg-theme-bg/40 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-theme-text">{sucursal.nombre}</td>
                    <td className="py-3.5 px-4 text-theme-text-muted">{sucursal.codigo}</td>
                    <td className="py-3.5 px-4 text-theme-text-muted">{sucursal.ubicacion}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-theme-bg border border-theme-border-subtle text-theme-text">
                        {sucursal.estado}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => openEditModal(sucursal)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-theme-text-muted hover:text-theme-text hover:bg-theme-bg cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Editar</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Crear / Editar Sucursal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-theme-surface border border-theme-border-subtle shadow-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-theme-border-subtle flex items-center justify-between">
              <h2 className="text-base font-bold text-theme-text">
                {editingSucursal ? 'Editar Sucursal' : 'Nueva Sucursal'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-theme-text-muted hover:text-theme-text cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-theme-text-muted mb-1">
                  Nombre de la sucursal
                </label>
                <input
                  type="text"
                  required
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  placeholder="Ej. Sucursal Centro"
                  className="w-full px-3.5 py-2 rounded-xl bg-theme-bg border border-theme-border-subtle text-sm text-theme-text focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-theme-text-muted mb-1">
                  Código
                </label>
                <input
                  type="text"
                  required
                  value={form.codigo}
                  onChange={(e) => setForm({ ...form, codigo: e.target.value })}
                  placeholder="Ej. SUC-01"
                  className="w-full px-3.5 py-2 rounded-xl bg-theme-bg border border-theme-border-subtle text-sm text-theme-text focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-theme-text-muted mb-1">
                  Ubicación
                </label>
                <input
                  type="text"
                  required
                  value={form.ubicacion}
                  onChange={(e) => setForm({ ...form, ubicacion: e.target.value })}
                  placeholder="Dirección o ciudad"
                  className="w-full px-3.5 py-2 rounded-xl bg-theme-bg border border-theme-border-subtle text-sm text-theme-text focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-theme-text-muted mb-1">
                  Estado
                </label>
                <select
                  value={form.estado}
                  onChange={(e) => setForm({ ...form, estado: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-theme-bg border border-theme-border-subtle text-sm text-theme-text focus:outline-none focus:border-amber-500"
                >
                  <option value="activa">Activa</option>
                  <option value="inactiva">Inactiva</option>
                </select>
              </div>

              {feedback && (
                <p className="text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-2">
                  {feedback}
                </p>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-theme-text-muted hover:text-theme-text cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs transition-colors cursor-pointer disabled:opacity-50"
                >
                  {saving ? 'Guardando...' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
