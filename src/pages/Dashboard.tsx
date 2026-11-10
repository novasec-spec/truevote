import { Link } from 'react-router-dom'
import { IoCheckmarkCircle, IoTimeOutline, IoLocationOutline, IoDocumentText } from 'react-icons/io5'
import { useStore } from '../store/store'

export default function Dashboard() {
  const user = useStore((s) => s.currentUser())!
  const election = useStore((s) => s.election)
  const geo = useStore((s) => s.geo)
  const votes = useStore((s) => s.votes)
  const hasVoted = !!user.hasVoted[election.id]
  const myVote = votes.find((v) => v.electionId === election.id && hasVoted)

  const station = geo.pollingStations.find((p) => p.id === user.pollingStationId)
  const ward = geo.wards.find((w) => w.id === user.wardId)

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl font-extrabold mb-1">Welcome, {user.fullName.split(' ')[0]}</h1>
      <p className="text-slate-500 mb-8">{election.name}</p>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="card p-5">
          <p className="text-xs text-slate-400 mb-1">Registration status</p>
          <p className="flex items-center gap-1.5 font-semibold text-success"><IoCheckmarkCircle /> {user.status === 'approved' ? 'Approved' : user.status}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs text-slate-400 mb-1">Polling station</p>
          <p className="flex items-center gap-1.5 font-semibold text-sm"><IoLocationOutline /> {station?.name}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs text-slate-400 mb-1">Election window</p>
          <p className="flex items-center gap-1.5 font-semibold text-sm"><IoTimeOutline /> {election.status === 'open' ? 'Open now' : election.status}</p>
        </div>
      </div>

      {hasVoted ? (
        <div className="card p-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="font-semibold flex items-center gap-1.5 text-success"><IoCheckmarkCircle /> You've already voted in this election</p>
            <p className="text-sm text-slate-500 mt-1">Your receipt code: <span className="font-mono">{myVote?.receiptCode}</span></p>
          </div>
          <Link to="/receipt" className="btn-ghost"><IoDocumentText /> View Receipt</Link>
        </div>
      ) : (
        <div className="card p-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="font-semibold">Ready to cast your ballot?</p>
            <p className="text-sm text-slate-500">Your polling station is {station?.name} in {ward?.name}.</p>
          </div>
          <Link to="/vote" className="btn-primary">Enter Voting Booth</Link>
        </div>
      )}

      <div className="card p-6 mt-6">
        <p className="font-semibold mb-3">Practice mode</p>
        <p className="text-sm text-slate-500 mb-3">Not sure what the ballot looks like? Try a risk-free sandbox run — it never touches the real ledger.</p>
        <Link to="/vote" className="btn-ghost">Try Sandbox Ballot</Link>
      </div>
    </div>
  )
}
