import { Navigate, Outlet } from 'react-router-dom'
import { useStore } from '../store/store'

export default function ProtectedRoute() {
  const user = useStore((s) => s.currentUser())
  if (!user) return <Navigate to="/login" replace />
  return <Outlet />
}
