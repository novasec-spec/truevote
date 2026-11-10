import { useState } from 'react'
import { IoCheckmark, IoClose, IoSearch } from 'react-icons/io5'
import { useStore } from '../../store/store'
import { useToast } from '../../components/Toast'

export default function AdminVoters() {
  const voters = useStore((s) => s.voters.filter((v) => v.role === 'voter'))
  const geo = useStore((s) => s.geo)
  const setVoterStatus = useStore((s) => s.setVoterStatus)
  const toast = useToast()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = voters.filter((v) =>
    (statusFilter === 'all' || v.status === statusFilter) &&
    (v.fullName.toLowerCase().includes(search.toLowerCase()) || v.nationalId.includes(search) || v.email.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="font-heading text-3xl font-extrabold mb-6">Voter Management</h1>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative max-w-xs w-full">
          <IoSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input placeholder="Search by name, ID, or email..." value={search} onChange={(e) => setSearch(e.target.value)} className="input pl-9" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input max-w-[180px]">
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-400 border-b border-slate-100 dark:border-slate-700">
            <tr><th className="p-4">Name</th><th className="p-4">National ID</th><th className="p-4">County</th><th className="p-4">Status</th><th className="p-4">Voted</th><th className="p-4">Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((v) => (
              <tr key={v.id} className="border-b border-slate-50 dark:border-slate-700/50">
                <td className="p-4 font-medium">{v.fullName}</td>
                <td className="p-4 font-mono text-xs">{v.nationalId}</td>
                <td className="p-4">{geo.counties.find((c) => c.id === v.countyId)?.name}</td>
                <td className="p-4"><span className={`badge ${v.status === 'approved' ? 'bg-success/10 text-success' : v.status === 'rejected' ? 'bg-danger/10 text-danger' : 'bg-warning/10 text-warning'}`}>{v.status}</span></td>
                <td className="p-4">{Object.values(v.hasVoted).some(Boolean) ? 'Yes' : 'No'}</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button onClick={() => { setVoterStatus(v.id, 'approved'); toast.push('success', `${v.fullName} approved`) }} className="text-success" title="Approve"><IoCheckmark size={18} /></button>
                    <button onClick={() => { setVoterStatus(v.id, 'rejected'); toast.push('info', `${v.fullName} rejected`) }} className="text-danger" title="Reject"><IoClose size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-slate-400">No voters match.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}
