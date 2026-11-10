import { useState } from 'react'
import { IoChevronDown } from 'react-icons/io5'

const faqs = [
  { q: 'Is my vote anonymous?', a: 'Yes. Your identity is hashed with a random salt before being linked to your vote — your name or National ID never touches the vote record.' },
  { q: 'Can I change my vote after submitting?', a: 'No. Once submitted, a vote is written into the hash-chain ledger and cannot be altered. Review carefully before confirming.' },
  { q: 'What if my OTP does not arrive?', a: "Check your spam folder and wait 60 seconds before requesting a new code. If it still fails, contact support via the Rafiki chatbot." },
  { q: 'How do I know my vote was counted?', a: "Use your receipt code on the Verify page. It confirms your vote's block number and timestamp without revealing your choice." },
  { q: 'Can I vote from my phone?', a: 'Yes — TRUEVOTE is fully responsive and works on any modern browser, mobile or desktop.' },
  { q: 'What happens if I lose my receipt code?', a: 'Your receipt is also saved to your account dashboard for the duration of the election.' },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl md:text-4xl font-extrabold mb-8">Frequently Asked Questions</h1>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <div key={f.q} className="card overflow-hidden">
            <button onClick={() => setOpenIdx(openIdx === i ? null : i)} className="w-full flex items-center justify-between px-5 py-4 text-left font-medium">
              {f.q}
              <IoChevronDown className={`transition-transform ${openIdx === i ? 'rotate-180' : ''}`} />
            </button>
            {openIdx === i && <div className="px-5 pb-4 text-sm text-slate-500">{f.a}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}
