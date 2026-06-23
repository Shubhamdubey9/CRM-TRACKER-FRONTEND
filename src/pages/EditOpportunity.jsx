import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Edit2 } from 'lucide-react'
import OpportunityForm from '../components/OpportunityForm'
import { PageLoader } from '../components/Loader'
import { useToast } from '../components/Toast'
import { opportunitiesService } from '../services/opportunities'

const EditOpportunity = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(true)
  const [opportunity, setOpportunity] = useState(null)

  useEffect(() => {
    const fetchOpportunity = async () => {
      try {
        const data = await opportunitiesService.getById(id)
        setOpportunity(data)
      } catch (error) {
        toast.error('Failed to load opportunity')
        navigate('/dashboard')
      } finally {
        setIsFetching(false)
      }
    }

    fetchOpportunity()
  }, [id, navigate])

  const handleSubmit = async (formData) => {
    setIsLoading(true)
    try {
      await opportunitiesService.update(id, formData)
      toast.success('Opportunity updated successfully')
      navigate('/dashboard')
    } catch (error) {
      toast.error(error.message || 'Failed to update opportunity')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    navigate('/dashboard')
  }

  if (isFetching) {
    return <PageLoader />
  }

  if (!opportunity) {
    return null
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-indigo-100 rounded-lg">
            <Edit2 className="h-5 w-5 text-indigo-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Edit Opportunity</h1>
            <p className="text-gray-600">
              Update details for {opportunity.customerName}
            </p>
          </div>
        </div>
      </div>

      <OpportunityForm
        initialData={opportunity}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={isLoading}
      />
    </div>
  )
}

export default EditOpportunity
