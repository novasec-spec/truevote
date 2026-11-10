import { Navigate, Outlet } from 'react-router-dom'
import { useStore } from '../store/store'

export default function AdminRoute() {
  const user = useStore((s) => s.currentUser())
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== 'admin') return <Navigate to="/dashboard" replace />
  return <Outlet />
}
