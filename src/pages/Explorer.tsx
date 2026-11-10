import { useEffect, useState } from 'react'
import { IoShieldCheckmark, IoAlertCircle, IoCube } from 'react-icons/io5'
import { useStore } from '../store/store'

export default function Explorer() {
  const blocks = useStore((s) => s.blocks)
  const verifyChainIntegrity = useStore((s) => s.verifyChainIntegrity)
  const [status, setStatus] = useState<'checking' | 'valid' | 'invalid'>('checking')

  useEffect(() => {
    verifyChainIntegrity().then((ok) => setStatus(ok ? 'valid' : 'invalid'))
  }, [blocks.length])

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl font-extrabold mb-2">Public Blockchain Explorer</h1>
      <p className="text-slate-500 mb-6">A tamper-evident, append-only ledger of every vote cast. Only hashes are shown — never voter identity or choices.</p>

      <div className={`card p-4 mb-8 flex items-center gap-2 ${status === 'valid' ? 'border-success/40' : status === 'invalid' ? 'border-danger/40' : ''}`}>
        {status === 'checking' && <span className="text-sm text-slate-500">Verifying chain integrity...</span>}
        {status === 'valid' && <><IoShieldCheckmark className="text-success" /> <span className="text-sm font-semibold text-success">Chain integrity verified — no tampering detected.</span></>}
        {status === 'invalid' && <><IoAlertCircle className="text-danger" /> <span className="text-sm font-semibold text-danger">Chain integrity check failed.</span></>}
      </div>

      {blocks.length === 0 ? (
        <div className="card p-10 text-center text-slate-500">No blocks yet — cast a vote to see the ledger grow.</div>
      ) : (
        <div className="space-y-3">
          {[...blocks].reverse().map((b) => (
            <div key={b.index} className="card p-4 font-mono text-xs">
              <div className="flex items-center gap-2 font-sans font-semibold text-sm mb-2"><IoCube className="text-trust" /> Block #{b.index}</div>
              <p className="truncate">Hash: {b.hash}</p>
              <p className="truncate text-slate-400">Prev: {b.previousHash}</p>
              <p className="text-slate-400">Time: {new Date(b.timestamp).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
