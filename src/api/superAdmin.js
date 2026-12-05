/**
 * Servicio de API para el módulo exclusivo de Super Admin (Multi-sucursal).
 * NOTA: Todos los métodos están preparados con estructura vacía / pendiente de conexión.
 * El backend se implementará en una fase posterior.
 */

export const EMPTY_CONSOLIDATED_METRICS = {
  ventasGlobales: 0,
  pedidosTotales: 0,
  sucursalesActivas: 0,
  alertasOperativas: 0,
  resumenPorSucursal: [],
  actividadReciente: [],
}

export const superAdminService = {
  /**
   * Obtener métricas consolidadas globales o filtradas por sucursal.
   * @param {string|null} sucursalId - null para todas las sucursales (consolidado)
   */
  async getConsolidatedMetrics(sucursalId = null) {
    // Pendiente de conexión al endpoint del backend (ej. GET /super-admin/metrics)
    return {
      ...EMPTY_CONSOLIDATED_METRICS,
      sucursalId,
      pendingConnection: true,
    }
  },

  /**
   * Listar todas las sucursales registradas.
   */
  async getSucursales() {
    // Pendiente de conexión al endpoint del backend (ej. GET /super-admin/sucursales)
    return {
      data: [],
      pendingConnection: true,
    }
  },

  /**
   * Crear una nueva sucursal.
   * @param {Object} payload
   */
  async createSucursal(payload) {
    // Pendiente de conexión al endpoint del backend (ej. POST /super-admin/sucursales)
    return {
      data: null,
      payload,
      pendingConnection: true,
    }
  },

  /**
   * Actualizar una sucursal existente.
   * @param {string|number} id
   * @param {Object} payload
   */
  async updateSucursal(id, payload) {
    // Pendiente de conexión al endpoint del backend (ej. PUT /super-admin/sucursales/:id)
    return {
      data: null,
      id,
      payload,
      pendingConnection: true,
    }
  },

  /**
   * Obtener reportes comparativos entre sucursales.
   * @param {Object} filters - { fechaInicio, fechaFin, sucursalIds, tipoReporte }
   */
  async getComparativeReports(filters = {}) {
    // Pendiente de conexión al endpoint del backend (ej. GET /super-admin/reports/comparative)
    return {
      series: [],
      rows: [],
      filters,
      pendingConnection: true,
    }
  },
}
