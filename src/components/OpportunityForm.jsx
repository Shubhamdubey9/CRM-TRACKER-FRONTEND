import { useState, useEffect } from 'react'
import { Save, X } from 'lucide-react'
import { ButtonLoader } from './Loader'

const stages = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost']
const priorities = ['Low', 'Medium', 'High']

const EMPTY = {
  customerName: '',
  contactName: '',
  contactEmail: '',
  contactPhone: '',
  requirement: '',
  estimatedValue: '',
  stage: 'New',
  priority: 'Medium',
  nextFollowUpDate: '',
  notes: '',
}

const OpportunityForm = ({ initialData, onSubmit, onCancel, isLoading }) => {
  const [formData, setFormData] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initialData) {
      setFormData({
        customerName: initialData.customerName || '',
        contactName: initialData.contactName || '',
        contactEmail: initialData.contactEmail || '',
        contactPhone: initialData.contactPhone || '',
        requirement: initialData.requirement || '',
        estimatedValue: initialData.estimatedValue ?? '',
        stage: initialData.stage || 'New',
        priority: initialData.priority || 'Medium',
        nextFollowUpDate: initialData.nextFollowUpDate
          ? new Date(initialData.nextFollowUpDate).toISOString().split('T')[0]
          : '',
        notes: initialData.notes || '',
      })
    }
  }, [initialData])

  const validate = () => {
    const newErrors = {}
    if (!formData.customerName.trim()) newErrors.customerName = 'Customer name is required'
    if (!formData.requirement.trim()) newErrors.requirement = 'Requirement summary is required'
    if (formData.estimatedValue !== '' && parseFloat(formData.estimatedValue) < 0)
      newErrors.estimatedValue = 'Deal value must be non-negative'
    if (formData.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail))
      newErrors.contactEmail = 'Invalid email format'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit({
      ...formData,
      estimatedValue: formData.estimatedValue === '' ? 0 : parseFloat(formData.estimatedValue),
      nextFollowUpDate: formData.nextFollowUpDate || null,
    })
  }

  const inputClass = (field) =>
    `w-full px-4 py-2.5 rounded-lg border ${
      errors[field] ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-indigo-500'
    } focus:border-transparent focus:ring-2 focus:outline-none transition-colors`

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Customer Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              className={inputClass('customerName')}
              placeholder="Acme Corp"
            />
            {errors.customerName && <p className="mt-1 text-sm text-red-500">{errors.customerName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Contact Person</label>
            <input
              type="text"
              name="contactName"
              value={formData.contactName}
              onChange={handleChange}
              className={inputClass('contactName')}
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Contact Email</label>
            <input
              type="email"
              name="contactEmail"
              value={formData.contactEmail}
              onChange={handleChange}
              className={inputClass('contactEmail')}
              placeholder="john@acme.com"
            />
            {errors.contactEmail && <p className="mt-1 text-sm text-red-500">{errors.contactEmail}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Contact Phone</label>
            <input
              type="tel"
              name="contactPhone"
              value={formData.contactPhone}
              onChange={handleChange}
              className={inputClass('contactPhone')}
              placeholder="+91 98765 43210"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Opportunity Details</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Requirement Summary <span className="text-red-500">*</span>
            </label>
            <textarea
              name="requirement"
              value={formData.requirement}
              onChange={handleChange}
              rows={3}
              className={inputClass('requirement')}
              placeholder="Describe the customer's requirements..."
            />
            {errors.requirement && <p className="mt-1 text-sm text-red-500">{errors.requirement}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Deal Value ($)</label>
              <input
                type="number"
                name="estimatedValue"
                value={formData.estimatedValue}
                onChange={handleChange}
                className={inputClass('estimatedValue')}
                placeholder="500000"
                min="0"
              />
              {errors.estimatedValue && <p className="mt-1 text-sm text-red-500">{errors.estimatedValue}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Stage</label>
              <select name="stage" value={formData.stage} onChange={handleChange} className={inputClass('stage')}>
                {stages.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Priority</label>
              <select name="priority" value={formData.priority} onChange={handleChange} className={inputClass('priority')}>
                {priorities.map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Next Follow Up Date</label>
            <input
              type="date"
              name="nextFollowUpDate"
              value={formData.nextFollowUpDate}
              onChange={handleChange}
              className={inputClass('nextFollowUpDate')}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={3}
              className={inputClass('notes')}
              placeholder="Additional notes..."
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <X className="h-4 w-4" />
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading && <ButtonLoader />}
          <Save className="h-4 w-4" />
          {initialData ? 'Update Opportunity' : 'Create Opportunity'}
        </button>
      </div>
    </form>
  )
}

export default OpportunityForm
