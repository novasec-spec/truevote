import { useStore } from '../../store/store'
import { useToast } from '../../components/Toast'

export default function AdminElections() {
  const election = useStore((s) => s.election)
  const setElectionStatus = useStore((s) => s.setElectionStatus)
  const resetMockData = useStore((s) => s.resetMockData)
  const toast = useToast()

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <h1 className="font-heading text-3xl font-extrabold mb-6">Election Settings</h1>

      <div className="card p-6 mb-6">
        <label className="label">Poll status</label>
        <select
          className="input"
          value={election.status}
          onChange={(e) => { setElectionStatus(e.target.value as any); toast.push('success', 'Election status updated') }}
        >
          <option value="draft">Draft</option>
          <option value="open">Open</option>
          <option value="closed">Closed</option>
          <option value="certified">Certified</option>
        </select>
        <p className="text-xs text-slate-400 mt-2">Voting is only allowed while status is "Open".</p>
      </div>

      <div className="card p-6 border-danger/30">
        <p className="font-semibold text-danger mb-2">Danger zone</p>
        <p className="text-sm text-slate-500 mb-4">Wipes all mock voters, votes, candidates, and blockchain blocks back to the seed dataset. Useful for demos.</p>
        <button
          onClick={() => { if (confirm('Reset all mock data? This cannot be undone.')) { resetMockData(); toast.push('info', 'Mock data reset to seed state') } }}
          className="btn-danger"
        >Reset Mock Data</button>
      </div>
    </div>
  )
}
