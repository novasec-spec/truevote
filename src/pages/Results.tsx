import { useMemo, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { IoTrophy, IoDownload } from 'react-icons/io5'
import { useStore } from '../store/store'

export default function Results() {
  const election = useStore((s) => s.election)
  const candidates = useStore((s) => s.candidates.filter((c) => c.status === 'approved'))
  const parties = useStore((s) => s.parties)
  const positions = useStore((s) => s.positions)
  const [positionId, setPositionId] = useState('pos_president')

  const filtered = useMemo(() => candidates
    .filter((c) => c.positionId === positionId)
    .sort((a, b) => b.votes - a.votes), [candidates, positionId])

  const totalVotes = filtered.reduce((sum, c) => sum + c.votes, 0)
  const chartData = filtered.map((c) => ({ name: c.name.split(' ')[0], votes: c.votes }))

  if (!election.resultsPublished) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h1 className="font-heading text-2xl font-extrabold mb-2">Results not yet published</h1>
        <p className="text-slate-500">The election administrator has not published results yet. Live counts remain sealed until then. Check back soon.</p>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-3xl font-extrabold">{election.status === 'certified' ? 'Certified Results' : 'Live Results'}</h1>
          <p className="text-slate-500 text-sm">{election.name}</p>
        </div>
        {election.status === 'certified' && <span className="badge bg-success/10 text-success">✓ Certified</span>}
      </div>

      <select value={positionId} onChange={(e) => setPositionId(e.target.value)} className="input max-w-xs mb-8">
        {positions.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>

      <div className="card p-6 mb-8">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="name" fontSize={12} />
            <YAxis fontSize={12} allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="votes" fill="#1E5EFF" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-3">
        {filtered.map((c, i) => {
          const party = parties.find((p) => p.id === c.partyId)
          const pct = totalVotes ? Math.round((c.votes / totalVotes) * 100) : 0
          return (
            <div key={c.id} className="card p-5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {i === 0 && totalVotes > 0 && <IoTrophy className="text-warning" />}
                  <span className="font-semibold">{i + 1}. {c.name}</span>
                  <span className="text-xs text-slate-500">{party?.name}</span>
                </div>
                <span className="font-heading font-bold">{c.votes.toLocaleString()} ({pct}%)</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                <div className="h-full bg-trust" style={{ width: `${pct}%` }} />
              </div>
            </div>
          )
        })}
      </div>

      <button onClick={() => window.print()} className="btn-ghost mt-8"><IoDownload /> Export / Print</button>
    </div>
  )
}
