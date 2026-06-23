import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api' })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export const opportunitiesService = {
  async getAll({ search, stage, priority, sortBy = 'createdAt', sortOrder = 'desc', page = 1, limit = 10 }) {
    const params = { sortBy, order: sortOrder, page, limit }
    if (search) params.search = search
    if (stage) params.stage = stage
    if (priority) params.priority = priority
    const { data } = await api.get('/opportunities', { params })
    return {
      data: data.opportunities,
      totalPages: 1,
      count: data.opportunities.length,
      summary: data.summary,
    }
  },

  async getById(id) {
    const { data } = await api.get(`/opportunities/${id}`)
    return data.opportunity
  },

  async create(opportunity) {
    const { data } = await api.post('/opportunities', opportunity)
    return data.opportunity
  },

  async update(id, updates) {
    const { data } = await api.put(`/opportunities/${id}`, updates)
    return data.opportunity
  },

  async delete(id) {
    await api.delete(`/opportunities/${id}`)
  },

  async getStats() {
    const { data } = await api.get('/opportunities')
    const s = data.summary
    return {
      totalOpportunities: s.total,
      totalPipelineValue: s.totalPipelineValue,
      wonOpportunities: s.byStage?.Won || 0,
      highPriority: s.highPriority,
    }
  },
}
