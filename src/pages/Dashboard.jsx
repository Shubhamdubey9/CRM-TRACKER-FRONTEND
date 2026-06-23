import { useState, useEffect, useCallback } from 'react'
import { Search, Filter, TrendingUp, DollarSign, Trophy, AlertTriangle } from 'lucide-react'
import StatsCard from '../components/StatsCard'
import OpportunityTable from '../components/OpportunityTable'
import { useToast } from '../components/Toast'
import { opportunitiesService } from '../services/opportunities'

const stages = ['', 'New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost']
const priorities = ['', 'Low', 'Medium', 'High']

const Dashboard = () => {
  const toast = useToast()

  const [opportunities, setOpportunities] = useState([])
  const [stats, setStats] = useState({
    totalOpportunities: 0,
    totalPipelineValue: 0,
    wonOpportunities: 0,
    highPriority: 0,
  })
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({ stage: '', priority: '' })
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState('desc')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const fetchData = useCallback(async () => {
    setIsLoading(true)
    try {
      const result = await opportunitiesService.getAll({
        search: searchQuery,
        stage: filters.stage,
        priority: filters.priority,
        sortBy,
        sortOrder,
        page: currentPage,
        limit: 10,
      })

      setOpportunities(result.data)
      setTotalPages(result.totalPages)
      if (result.summary) {
        const s = result.summary
        setStats({
          totalOpportunities: s.total,
          totalPipelineValue: s.totalPipelineValue,
          wonOpportunities: s.byStage?.Won || 0,
          highPriority: s.highPriority,
        })
      }
    } catch (error) {
      toast.error('Failed to load opportunities')
    } finally {
      setIsLoading(false)
    }
  }, [searchQuery, filters, sortBy, sortOrder, currentPage])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(field)
      setSortOrder('desc')
    }
  }

  const handleDelete = async (id) => {
    try {
      await opportunitiesService.delete(id)
      toast.success('Opportunity deleted successfully')
      fetchData()
    } catch (error) {
      toast.error('Failed to delete opportunity')
    }
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }))
    setCurrentPage(1)
  }

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value)
    setCurrentPage(1)
  }

  const selectClass =
    'px-3 py-2 pr-8 rounded-lg border border-gray-300 bg-white text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none appearance-none cursor-pointer'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Opportunity Dashboard</h1>
        <p className="mt-1 text-gray-600">Manage and track your sales opportunities</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Opportunities"
          value={stats.totalOpportunities}
          icon={TrendingUp}
          color="indigo"
        />
        <StatsCard
          title="Pipeline Value"
          value={`$${stats.totalPipelineValue.toLocaleString()}`}
          icon={DollarSign}
          color="green"
        />
        <StatsCard
          title="Won Opportunities"
          value={stats.wonOpportunities}
          icon={Trophy}
          color="blue"
        />
        <StatsCard
          title="High Priority"
          value={stats.highPriority}
          icon={AlertTriangle}
          color="amber"
        />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by customer name or requirement..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-500">Filters:</span>
            </div>

            <div className="relative">
              <select
                value={filters.stage}
                onChange={(e) => handleFilterChange('stage', e.target.value)}
                className={selectClass}
              >
                <option value="">All Stages</option>
                {stages.slice(1).map((stage) => (
                  <option key={stage} value={stage}>
                    {stage}
                  </option>
                ))}
              </select>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg
                  className="h-4 w-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>

            <div className="relative">
              <select
                value={filters.priority}
                onChange={(e) => handleFilterChange('priority', e.target.value)}
                className={selectClass}
              >
                <option value="">All Priorities</option>
                {priorities.slice(1).map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg
                  className="h-4 w-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <OpportunityTable
        opportunities={opportunities}
        isLoading={isLoading}
        onSort={handleSort}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onDelete={handleDelete}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  )
}

export default Dashboard
