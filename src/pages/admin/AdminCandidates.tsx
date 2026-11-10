import { useState } from 'react'
import { IoAdd, IoCreate, IoTrash, IoBan, IoCheckmark } from 'react-icons/io5'
import { useStore } from '../../store/store'
import { useToast } from '../../components/Toast'
import type { Candidate, CandidateStatus } from '../../types'

const emptyForm = {
  name: '', positionId: 'pos_president', partyId: 'p1', manifesto: '',
  level: 'national' as 'national' | 'county', countyId: 'c1', status: 'approved' as CandidateStatus,
}

export default function AdminCandidates() {
  const candidates = useStore((s) => s.candidates)
  const parties = useStore((s) => s.parties)
  const positions = useStore((s) => s.positions)
  const geo = useStore((s) => s.geo)
  const addCandidate = useStore((s) => s.addCandidate)
  const updateCandidate = useStore((s) => s.updateCandidate)
  const removeCandidate = useStore((s) => s.removeCandidate)
  const setCandidateStatus = useStore((s) => s.setCandidateStatus)
  const toast = useToast()

  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [positionFilter, setPositionFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = candidates.filter((c) =>
    (positionFilter === 'all' || c.positionId === positionFilter) &&
    c.name.toLowerCase().includes(search.toLowerCase())
  )

  const openAdd = () => { setForm(emptyForm); setEditingId(null); setModalOpen(true) }
  const openEdit = (c: Candidate) => {
    setForm({
      name: c.name, positionId: c.positionId, partyId: c.partyId, manifesto: c.manifesto,
      level: c.scope.level === 'national' ? 'national' : 'county', countyId: c.scope.countyId || 'c1', status: c.status,
    })
    setEditingId(c.id)
    setModalOpen(true)
  }

  const save = () => {
    if (!form.name.trim()) { toast.push('error', 'Candidate name is required'); return }
    const payload = {
      name: form.name, positionId: form.positionId, partyId: form.partyId, manifesto: form.manifesto,
      photoSeed: form.name,
      scope: form.level === 'national' ? { level: 'national' as const } : { level: 'county' as const, countyId: form.countyId },
      status: form.status,
    }
    if (editingId) { updateCandidate(editingId, payload); toast.push('success', 'Candidate updated — now live on the public site') }
    else { addCandidate(payload); toast.push('success', 'Candidate added — now live on /candidates') }
    setModalOpen(false)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="font-heading text-3xl font-extrabold">Candidate Enrollment</h1>
        <button onClick={openAdd} className="btn-primary"><IoAdd /> Add Candidate</button>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="input max-w-xs" />
        <select value={positionFilter} onChange={(e) => setPositionFilter(e.target.value)} className="input max-w-[220px]">
          <option value="all">All positions</option>
          {positions.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-400 border-b border-slate-100 dark:border-slate-700">
            <tr>
              <th className="p-4">Candidate</th><th className="p-4">Position</th><th className="p-4">Party</th>
              <th className="p-4">Status</th><th className="p-4">Votes</th><th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => {
              const party = parties.find((p) => p.id === c.partyId)
              const position = positions.find((p) => p.id === c.positionId)
              return (
                <tr key={c.id} className="border-b border-slate-50 dark:border-slate-700/50">
                  <td className="p-4 font-medium">{c.name}</td>
                  <td className="p-4">{position?.name}</td>
                  <td className="p-4">{party?.name}</td>
                  <td className="p-4">
                    <span className={`badge ${c.status === 'approved' ? 'bg-success/10 text-success' : c.status === 'disqualified' ? 'bg-danger/10 text-danger' : 'bg-slate-100 dark:bg-slate-700'}`}>{c.status}</span>
                  </td>
                  <td className="p-4">{c.votes}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(c)} title="Edit" className="text-trust"><IoCreate size={18} /></button>
                      {c.status !== 'disqualified' ? (
                        <button onClick={() => { setCandidateStatus(c.id, 'disqualified'); toast.push('info', `${c.name} disqualified`) }} title="Disqualify" className="text-warning"><IoBan size={18} /></button>
                      ) : (
                        <button onClick={() => { setCandidateStatus(c.id, 'approved'); toast.push('success', `${c.name} reinstated`) }} title="Reinstate" className="text-success"><IoCheckmark size={18} /></button>
                      )}
                      <button onClick={() => { removeCandidate(c.id); toast.push('info', `${c.name} removed`) }} title="Remove" className="text-danger"><IoTrash size={18} /></button>
                    </div>
                  </td>
                </tr>
              )
            })}
            {filtered.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-slate-400">No candidates match.</td></tr>}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setModalOpen(false)}>
          <div className="card p-6 w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-heading text-xl font-bold mb-4">{editingId ? 'Edit Candidate' : 'Add Candidate'}</h2>
            <div className="space-y-3">
              <div><label className="label">Name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Position</label>
                  <select className="input" value={form.positionId} onChange={(e) => setForm({ ...form, positionId: e.target.value })}>
                    {positions.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <div><label className="label">Party</label>
                  <select className="input" value={form.partyId} onChange={(e) => setForm({ ...form, partyId: e.target.value })}>
                    {parties.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Scope</label>
                  <select className="input" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value as any })}>
                    <option value="national">National</option>
                    <option value="county">County</option>
                  </select>
                </div>
                {form.level === 'county' && (
                  <div><label className="label">County</label>
                    <select className="input" value={form.countyId} onChange={(e) => setForm({ ...form, countyId: e.target.value })}>
                      {geo.counties.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                )}
              </div>
              <div><label className="label">Manifesto</label><textarea className="input" rows={3} value={form.manifesto} onChange={(e) => setForm({ ...form, manifesto: e.target.value })} /></div>
              <div><label className="label">Status</label>
                <select className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as CandidateStatus })}>
                  <option value="draft">Draft</option><option value="approved">Approved</option><option value="disqualified">Disqualified</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button onClick={() => setModalOpen(false)} className="btn-ghost">Cancel</button>
              <button onClick={save} className="btn-primary">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
