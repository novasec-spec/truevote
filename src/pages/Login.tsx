import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IoLogIn, IoInformationCircle } from 'react-icons/io5'
import { useStore } from '../store/store'
import { useToast } from '../components/Toast'

export default function Login() {
  const [nationalId, setNationalId] = useState('')
  const [password, setPassword] = useState('')
  const login = useStore((s) => s.login)
  const nav = useNavigate()
  const toast = useToast()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const res = login(nationalId, password)
    if (!res.ok) { toast.push('error', res.error || 'Login failed'); return }
    const user = useStore.getState().currentUser()
    toast.push('success', `Welcome back, ${user?.fullName.split(' ')[0]}!`)
    nav(user?.role === 'admin' ? '/admin' : '/dashboard')
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl font-extrabold mb-2">Voter Login</h1>
      <p className="text-slate-500 mb-8">Log in with your National ID and password.</p>

      <form onSubmit={submit} className="card p-6 space-y-4">
        <div><label className="label">National ID</label><input className="input" value={nationalId} onChange={(e) => setNationalId(e.target.value)} /></div>
        <div><label className="label">Password</label><input type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        <button type="submit" className="btn-primary w-full"><IoLogIn /> Login</button>
        <p className="text-sm text-center"><Link to="/forgot-password" className="text-trust">Forgot password?</Link></p>
      </form>

      <div className="card p-4 mt-6 bg-trust/5 border-trust/20 text-xs space-y-1">
        <p className="flex items-center gap-1.5 font-semibold text-trust"><IoInformationCircle /> Demo credentials</p>
        <p>Voter — National ID <code className="font-mono">30011223</code>, password <code className="font-mono">Passw0rd!</code></p>
        <p>Admin — National ID <code className="font-mono">ADMIN001</code>, password <code className="font-mono">Admin123!</code></p>
      </div>
    </div>
  )
}
