import { useMemo, useState } from 'react'
import { useStore } from '../store/store'

export default function Candidates() {
  const candidates = useStore((s) => s.candidates.filter((c) => c.status === 'approved'))
  const parties = useStore((s) => s.parties)
  const positions = useStore((s) => s.positions)
  const geo = useStore((s) => s.geo)
  const [positionFilter, setPositionFilter] = useState('all')
  const [partyFilter, setPartyFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => candidates.filter((c) =>
    (positionFilter === 'all' || c.positionId === positionFilter) &&
    (partyFilter === 'all' || c.partyId === partyFilter) &&
    c.name.toLowerCase().includes(search.toLowerCase())
  ), [candidates, positionFilter, partyFilter, search])

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl md:text-4xl font-extrabold mb-2">Meet the Candidates</h1>
      <p className="text-slate-500 mb-8">Browse everyone standing in the {useStore.getState().election.name}.</p>

      <div className="flex flex-wrap gap-3 mb-8">
        <input placeholder="Search by name..." value={search} onChange={(e) => setSearch(e.target.value)} className="input max-w-xs" />
        <select value={positionFilter} onChange={(e) => setPositionFilter(e.target.value)} className="input max-w-[200px]">
          <option value="all">All positions</option>
          {positions.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <select value={partyFilter} onChange={(e) => setPartyFilter(e.target.value)} className="input max-w-[200px]">
          <option value="all">All parties</option>
          {parties.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="card p-10 text-center text-slate-500">No candidates match your filters.</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c) => {
            const party = parties.find((p) => p.id === c.partyId)
            const position = positions.find((p) => p.id === c.positionId)
            const county = c.scope.countyId ? geo.counties.find((co) => co.id === c.scope.countyId) : null
            return (
              <div key={c.id} className="card p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-heading font-bold" style={{ background: party?.color }}>
                    {c.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-xs text-slate-500">{party?.name}</p>
                  </div>
                </div>
                <div className="flex gap-2 mb-3">
                  <span className="badge bg-trust/10 text-trust">{position?.name}</span>
                  {county && <span className="badge bg-slate-100 dark:bg-slate-700">{county.name}</span>}
                </div>
                <p className="text-sm text-slate-500 line-clamp-3">{c.manifesto}</p>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
