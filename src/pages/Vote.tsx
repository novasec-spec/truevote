import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store/store'
import { useToast } from '../components/Toast'

export default function Vote() {
  const user = useStore((s) => s.currentUser())!
  const election = useStore((s) => s.election)
  const allCandidates = useStore((s) => s.candidates.filter((c) => c.status === 'approved'))
  const positions = useStore((s) => s.positions)
  const parties = useStore((s) => s.parties)
  const nav = useNavigate()
  const toast = useToast()

  const hasVoted = !!user.hasVoted[election.id]

  // Only show positions the voter is eligible for AND that have at least one candidate seeded.
  const applicablePositions = useMemo(() => positions.filter((p) => {
    const candidatesForPos = allCandidates.filter((c) => c.positionId === p.id)
    if (candidatesForPos.length === 0) return false
    if (p.scope === 'national') return true
    if (p.scope === 'county') return candidatesForPos.some((c) => c.scope.countyId === user.countyId)
    return true
  }), [positions, allCandidates, user])

  const [step, setStep] = useState(0)
  const [choices, setChoices] = useState<Record<string, string>>({})

  if (hasVoted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <h1 className="font-heading text-2xl font-extrabold mb-2">You've already voted</h1>
        <p className="text-slate-500 mb-6">Each voter may cast one ballot per election. View your receipt from your dashboard.</p>
        <button onClick={() => nav('/dashboard')} className="btn-primary">Back to Dashboard</button>
      </div>
    )
  }

  if (election.status !== 'open') {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <h1 className="font-heading text-2xl font-extrabold mb-2">Polls are closed</h1>
        <p className="text-slate-500">Voting is not currently open for this election.</p>
      </div>
    )
  }

  const position = applicablePositions[step]
  const candidatesForStep = allCandidates.filter((c) => c.positionId === position?.id && (c.scope.level !== 'county' || c.scope.countyId === user.countyId))

  const select = (candidateId: string) => setChoices((c) => ({ ...c, [position.id]: candidateId }))

  const next = () => {
    if (step < applicablePositions.length - 1) setStep((s) => s + 1)
    else {
      sessionStorage.setItem('truevote-pending-choices', JSON.stringify(choices))
      nav('/vote/review')
    }
  }

  if (!position) {
    return <div className="max-w-lg mx-auto px-4 py-24 text-center text-slate-500">No ballot positions apply to your location yet.</div>
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="flex items-center justify-between mb-2">
        <h1 className="font-heading text-2xl font-extrabold">{election.name}</h1>
        <span className="text-sm text-slate-500">Position {step + 1} of {applicablePositions.length}</span>
      </div>
      <div className="flex gap-1.5 mb-8">
        {applicablePositions.map((_, i) => (
          <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-trust' : 'bg-slate-200 dark:bg-slate-700'}`} />
        ))}
      </div>

      <h2 className="font-heading text-xl font-bold mb-4">{position.name}</h2>
      <div className="space-y-3">
        {candidatesForStep.map((c) => {
          const party = parties.find((p) => p.id === c.partyId)
          const selected = choices[position.id] === c.id
          return (
            <button
              key={c.id}
              onClick={() => select(c.id)}
              className={`w-full text-left card p-4 flex items-center gap-4 transition ${selected ? 'ring-2 ring-trust border-trust' : ''}`}
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-heading font-bold flex-shrink-0" style={{ background: party?.color }}>
                {c.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div className="flex-1">
                <p className="font-semibold">{c.name}</p>
                <p className="text-xs text-slate-500">{party?.name}</p>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 ${selected ? 'bg-trust border-trust' : 'border-slate-300'}`} />
            </button>
          )
        })}
      </div>

      <div className="flex justify-between mt-8">
        <button disabled={step === 0} onClick={() => setStep((s) => s - 1)} className="btn-ghost">Back</button>
        <div className="flex gap-2">
          <button onClick={() => { const c = { ...choices }; delete c[position.id]; setChoices(c); next() }} className="btn-ghost">Skip</button>
          <button disabled={!choices[position.id]} onClick={next} className="btn-primary">
            {step === applicablePositions.length - 1 ? 'Review Ballot' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  )
}
