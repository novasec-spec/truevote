import { Link } from 'react-router-dom'
import { IoWarning } from 'react-icons/io5'

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <IoWarning className="mx-auto text-warning mb-4" size={48} />
      <h1 className="font-heading text-2xl font-extrabold mb-2">Page not found</h1>
      <p className="text-slate-500 mb-6">The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="btn-primary">Back to Home</Link>
    </div>
  )
}
