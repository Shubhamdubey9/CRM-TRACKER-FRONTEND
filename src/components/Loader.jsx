import { Loader2 } from 'lucide-react'

export const Loader = ({ size = 'default', className = '' }) => {
  const sizes = {
    small: 'w-4 h-4',
    default: 'w-6 h-6',
    large: 'w-8 h-8',
  }

  return (
    <Loader2
      className={`animate-spin text-indigo-600 ${sizes[size]} ${className}`}
    />
  )
}

export const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <Loader size="large" />
  </div>
)

export const ButtonLoader = () => (
  <Loader size="small" className="mr-2" />
)
