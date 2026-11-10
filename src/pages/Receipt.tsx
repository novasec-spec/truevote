import { useRef } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { IoDownload, IoShieldCheckmark } from 'react-icons/io5'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { useStore } from '../store/store'
import { useToast } from '../components/Toast'

export default function Receipt() {
  const user = useStore((s) => s.currentUser())!
  const election = useStore((s) => s.election)
  const votes = useStore((s) => s.votes)
  const toast = useToast()
  const ref = useRef<HTMLDivElement>(null)

  const myVote = votes.find((v) => v.electionId === election.id && !!user.hasVoted[election.id])

  const downloadPdf = async () => {
    if (!ref.current) return
    const canvas = await html2canvas(ref.current, { backgroundColor: '#ffffff', scale: 2 })
    const img = canvas.toDataURL('image/png')
    const pdf = new jsPDF({ unit: 'px', format: [canvas.width / 2, canvas.height / 2] })
    pdf.addImage(img, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2)
    pdf.save(`truevote-receipt-${myVote?.receiptCode}.pdf`)
    toast.push('success', 'Receipt PDF downloaded')
  }

  if (!myVote) {
    return <div className="max-w-lg mx-auto px-4 py-24 text-center text-slate-500">You haven't voted yet in this election.</div>
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl font-extrabold mb-8 text-center">My Voting Receipt</h1>

      <div ref={ref} className="card p-8 bg-white dark:bg-white text-navy text-center">
        <div className="flex items-center justify-center gap-2 font-heading font-extrabold text-lg mb-1">
          <IoShieldCheckmark className="text-trust" /> TRUEVOTE
        </div>
        <p className="text-xs text-slate-400 mb-6">{election.name}</p>

        <div className="flex justify-center mb-6">
          <QRCodeSVG value={`${myVote.receiptCode}|${myVote.blockHash}`} size={160} />
        </div>

        <p className="font-mono text-xl font-bold tracking-wide mb-1">{myVote.receiptCode}</p>
        <p className="text-xs text-slate-400 mb-6">Block #{myVote.blockIndex} · {new Date(myVote.timestamp).toLocaleString()}</p>

        <p className="text-[11px] text-slate-400 border-t border-slate-200 pt-4">
          This receipt proves your vote was recorded — it does NOT reveal your choice.
        </p>
      </div>

      <button onClick={downloadPdf} className="btn-primary w-full mt-6"><IoDownload /> Download PDF</button>
    </div>
  )
}
