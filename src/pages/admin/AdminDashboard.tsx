import { Link } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { IoPeople, IoCheckboxOutline, IoCube, IoStatsChart, IoPersonAdd, IoAlertCircle } from 'react-icons/io5'
import { useStore } from '../../store/store'

export default function AdminDashboard() {
  const voters = useStore((s) => s.voters.filter((v) => v.role === 'voter'))
  const votes = useStore((s) => s.votes)
  const blocks = useStore((s) => s.blocks)
  const election = useStore((s) => s.election)
  const auditLogs = useStore((s) => s.auditLogs)
  const geo = useStore((s) => s.geo)

  const turnout = voters.length ? Math.round((votes.length / voters.length) * 100) : 0

  const votesByCounty = geo.counties.map((c) => {
    const votersInCounty = voters.filter((v) => v.countyId === c.id).map((v) => v.id)
    // approximate: count votes cast where voterHash namespace overlaps county count proportionally
    return { name: c.name, votes: Math.round((votes.length * votersInCounty.length) / Math.max(1, voters.length)) }
  })

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="font-heading text-3xl font-extrabold mb-1">Admin Overview</h1>
      <p className="text-slate-500 mb-8">{election.name} · Status: <span className="capitalize font-semibold">{election.status}</span></p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {[
          [<IoPeople key="a" />, 'Total Voters', voters.length],
          [<IoCheckboxOutline key="b" />, 'Votes Cast', votes.length],
          [<IoStatsChart key="c" />, 'Turnout', `${turnout}%`],
          [<IoCube key="d" />, 'Blockchain Blocks', blocks.length],
          [<IoAlertCircle key="e" />, 'Pending Reviews', voters.filter((v) => v.status === 'pending').length],
        ].map(([icon, label, val]) => (
          <div key={label as string} className="card p-5">
            <div className="text-trust mb-2">{icon}</div>
            <p className="text-2xl font-heading font-extrabold">{val}</p>
            <p className="text-xs text-slate-400">{label as string}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="card p-6">
          <p className="font-semibold mb-4">Turnout by county (est.)</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={votesByCounty}>
              <XAxis dataKey="name" fontSize={12} />
              <YAxis fontSize={12} allowDecimals={false} />
              <Tooltip />
              <Line type="monotone" dataKey="votes" stroke="#1E5EFF" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card p-6">
          <p className="font-semibold mb-4">Recent activity</p>
          <div className="space-y-2 max-h-[220px] overflow-y-auto text-sm">
            {auditLogs.slice(0, 10).map((l) => (
              <div key={l.id} className="flex justify-between border-b border-slate-100 dark:border-slate-700 pb-1.5">
                <span>{l.actor} · {l.action.replaceAll('_', ' ').toLowerCase()}</span>
                <span className="text-slate-400 text-xs">{new Date(l.timestamp).toLocaleTimeString()}</span>
              </div>
            ))}
            {auditLogs.length === 0 && <p className="text-slate-400">No activity yet.</p>}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to="/admin/candidates" className="btn-primary"><IoPersonAdd /> Manage Candidates</Link>
        <Link to="/admin/voters" className="btn-ghost">Manage Voters</Link>
        <Link to="/admin/elections" className="btn-ghost">Election Settings</Link>
        <Link to="/admin/results" className="btn-ghost">Publish Results</Link>
        <Link to="/explorer" className="btn-ghost">Audit Ledger</Link>
      </div>
    </div>
  )
}
