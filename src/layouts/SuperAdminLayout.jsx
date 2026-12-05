import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Building2,
  BarChart3,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  ArrowLeftRight,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useSucursal } from '../context/SucursalContext'
import SucursalSelector from '../components/super-admin/SucursalSelector'

const NAV_ITEMS = [
  {
    to: '/super-admin/consolidado',
    label: 'Panel Consolidado',
    icon: LayoutDashboard,
  },
  {
    to: '/super-admin/sucursales',
    label: 'Gestión de Sucursales',
    icon: Building2,
  },
  {
    to: '/super-admin/reportes',
    label: 'Reportes Comparativos',
    icon: BarChart3,
  },
]

export default function SuperAdminLayout() {
  const { user, logout } = useAuth()
  const { isConsolidated, selectedSucursal } = useSucursal()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text flex">
      {/* Overlay móvil */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar exclusivo Super Admin */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-theme-surface border-r border-amber-500/20 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-theme-border-subtle">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-sm font-bold tracking-tight text-theme-text">
                Super Admin
              </span>
              <span className="block text-[10px] uppercase tracking-wider text-amber-400 font-semibold">
                Entorno Multi-Sucursal
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-theme-text-muted hover:text-theme-text"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                    : 'text-theme-text-muted hover:text-theme-text hover:bg-theme-bg/60'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-theme-border-subtle space-y-2">
          <button
            type="button"
            onClick={() => navigate('/admin/dashboard')}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium text-theme-text-muted hover:text-theme-text hover:bg-theme-bg/60 transition-colors cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4 shrink-0" />
            <span>Ir a vista operativa</span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      {/* Contenido principal */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar diferenciado */}
        <header className="h-16 px-4 sm:px-6 bg-theme-surface/80 backdrop-blur border-b border-amber-500/20 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-theme-border-subtle text-theme-text-muted hover:text-theme-text"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="hidden sm:flex items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/25">
                MODO GLOBAL
              </span>
              <span className="text-xs text-theme-text-muted truncate">
                {isConsolidated
                  ? 'Vista consolidada de todas las sucursales'
                  : `Sucursal seleccionada: ${selectedSucursal?.nombre || 'Individual'}`}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <SucursalSelector />
            <div className="hidden md:flex items-center gap-2 pl-3 border-l border-theme-border-subtle">
              <div className="text-right">
                <p className="text-xs font-semibold text-theme-text leading-tight">
                  {user?.name || 'Super Admin'}
                </p>
                <p className="text-[10px] text-amber-400 uppercase tracking-wider">
                  {user?.role || 'super_admin'}
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
