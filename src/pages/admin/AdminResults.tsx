import { IoCloudUpload, IoLockClosed, IoDocumentText } from 'react-icons/io5'
import { useStore } from '../../store/store'
import { useToast } from '../../components/Toast'

export default function AdminResults() {
  const election = useStore((s) => s.election)
  const publishResults = useStore((s) => s.publishResults)
  const freezeResults = useStore((s) => s.freezeResults)
  const candidates = useStore((s) => s.candidates.filter((c) => c.status === 'approved' && c.positionId === 'pos_president')).sort((a, b) => b.votes - a.votes)
  const toast = useToast()

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="font-heading text-3xl font-extrabold mb-6">Results Management</h1>

      <div className="card p-6 mb-6">
        <p className="font-semibold mb-1">{election.name}</p>
        <p className="text-sm text-slate-500 mb-4">Status: <span className="capitalize font-semibold">{election.status}</span> · Results {election.resultsPublished ? 'published' : 'sealed'}</p>
        <div className="flex flex-wrap gap-3">
          <button
            disabled={election.resultsPublished}
            onClick={() => { publishResults(); toast.push('success', 'Results published to /results') }}
            className="btn-primary"
          ><IoCloudUpload /> Publish Live Results</button>
          <button
            disabled={election.status === 'certified'}
            onClick={() => { freezeResults(); toast.push('success', 'Results certified and frozen') }}
            className="btn-success"
          ><IoLockClosed /> Freeze & Certify</button>
        </div>
      </div>

      <div className="card p-6">
        <p className="font-semibold mb-4 flex items-center gap-2"><IoDocumentText /> Presidential race preview</p>
        <div className="space-y-2 text-sm">
          {candidates.map((c, i) => (
            <div key={c.id} className="flex justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
              <span>{i + 1}. {c.name}</span>
              <span className="font-semibold">{c.votes.toLocaleString()} votes</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
