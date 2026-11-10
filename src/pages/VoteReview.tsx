import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IoWarning, IoCreate } from 'react-icons/io5'
import { useStore } from '../store/store'
import { useToast } from '../components/Toast'

export default function VoteReview() {
  const nav = useNavigate()
  const toast = useToast()
  const candidates = useStore((s) => s.candidates)
  const positions = useStore((s) => s.positions)
  const parties = useStore((s) => s.parties)
  const castVote = useStore((s) => s.castVote)
  const [choices, setChoices] = useState<Record<string, string>>({})
  const [confirmPw, setConfirmPw] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const user = useStore((s) => s.currentUser())!

  useEffect(() => {
    const raw = sessionStorage.getItem('truevote-pending-choices')
    if (!raw) { nav('/vote'); return }
    setChoices(JSON.parse(raw))
  }, [])

  const submit = async () => {
    if (confirmPw !== user.password) { toast.push('error', 'AUTH_001: Password does not match. Re-enter to confirm.'); return }
    setSubmitting(true)
    const list = Object.entries(choices).map(([positionId, candidateId]) => ({ positionId, candidateId }))
    const res = await castVote(list)
    setSubmitting(false)
    if (!res.ok) { toast.push('error', res.error || 'Something went wrong'); return }
    sessionStorage.setItem('truevote-last-receipt', res.receipt!.receiptCode)
    sessionStorage.removeItem('truevote-pending-choices')
    nav('/vote/success')
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl font-extrabold mb-2">Review Your Ballot</h1>
      <p className="text-slate-500 mb-8">Check every choice carefully.</p>

      <div className="space-y-3 mb-6">
        {Object.entries(choices).map(([positionId, candidateId]) => {
          const position = positions.find((p) => p.id === positionId)
          const candidate = candidates.find((c) => c.id === candidateId)
          const party = parties.find((p) => p.id === candidate?.partyId)
          return (
            <div key={positionId} className="card p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">{position?.name}</p>
                <p className="font-semibold">{candidate?.name} <span className="text-xs text-slate-500 font-normal">({party?.name})</span></p>
              </div>
              <button onClick={() => nav('/vote')} className="text-trust text-sm flex items-center gap-1"><IoCreate size={14} /> Edit</button>
            </div>
          )
        })}
      </div>

      <div className="card p-4 bg-warning/10 border-warning/30 flex gap-2 mb-6">
        <IoWarning className="text-warning flex-shrink-0" />
        <p className="text-sm text-slate-600 dark:text-slate-300">Once submitted, your vote cannot be changed. Please confirm your password to finalize.</p>
      </div>

      <div className="card p-6">
        <label className="label">Confirm your password to submit</label>
        <input type="password" className="input mb-4" value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} />
        <button disabled={submitting || !confirmPw} onClick={submit} className="btn-success w-full">
          {submitting ? 'Submitting...' : 'Confirm & Submit Vote'}
        </button>
      </div>
    </div>
  )
}
