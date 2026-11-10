import { useState } from 'react'
import { IoCheckmarkCircle, IoCloseCircle, IoSearch } from 'react-icons/io5'
import { useStore } from '../store/store'

export default function Verify() {
  const [code, setCode] = useState('')
  const [result, setResult] = useState<'idle' | 'found' | 'notfound'>('idle')
  const verifyReceipt = useStore((s) => s.verifyReceipt)
  const blocks = useStore((s) => s.blocks)
  const [record, setRecord] = useState<ReturnType<typeof verifyReceipt>>(null)

  const check = () => {
    const r = verifyReceipt(code)
    setRecord(r)
    setResult(r ? 'found' : 'notfound')
  }

  const votesAtBlock = record ? blocks.findIndex((b) => b.index === record.blockIndex) + 1 : 0

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl font-extrabold mb-2">Verify My Vote</h1>
      <p className="text-slate-500 mb-8">Enter your receipt code to confirm your vote was recorded. This never reveals who you voted for.</p>

      <div className="card p-6">
        <label className="label">Receipt code</label>
        <div className="flex gap-2">
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="TV-2027-XXXX-XXXX-XXXX" className="input font-mono" />
          <button onClick={check} className="btn-primary !px-4"><IoSearch /></button>
        </div>

        {result === 'found' && record && (
          <div className="mt-6 rounded-xl bg-success/10 border border-success/30 p-4">
            <p className="flex items-center gap-2 font-semibold text-success mb-2"><IoCheckmarkCircle /> Vote recorded successfully</p>
            <ul className="text-sm space-y-1 text-slate-600 dark:text-slate-300">
              <li>Block #{record.blockIndex} of {blocks.length}</li>
              <li>Recorded {new Date(record.timestamp).toLocaleString()}</li>
              <li className="font-mono text-xs break-all">Hash: {record.blockHash}</li>
            </ul>
            <p className="text-xs text-slate-400 mt-3">This receipt proves your vote was recorded — it does not reveal your choice.</p>
          </div>
        )}

        {result === 'notfound' && (
          <div className="mt-6 rounded-xl bg-danger/10 border border-danger/30 p-4 flex items-center gap-2 text-danger font-semibold">
            <IoCloseCircle /> No vote found for that receipt code.
          </div>
        )}
      </div>
    </div>
  )
}
