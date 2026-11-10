import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { IoCheckmarkCircle } from 'react-icons/io5'

export default function VoteSuccess() {
  const nav = useNavigate()
  const code = sessionStorage.getItem('truevote-last-receipt')

  useEffect(() => { if (!code) nav('/dashboard') }, [])
  if (!code) return null

  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', bounce: 0.5 }}>
        <IoCheckmarkCircle className="mx-auto text-success" size={72} />
      </motion.div>
      <h1 className="font-heading text-3xl font-extrabold mt-6 mb-2">Vote Recorded!</h1>
      <p className="text-slate-500 mb-2">Your ballot has been securely recorded on the TRUEVOTE ledger.</p>
      <p className="font-mono text-lg bg-slate-100 dark:bg-slate-700 rounded-xl px-4 py-2 inline-block mt-4">{code}</p>
      <div className="flex justify-center gap-3 mt-8">
        <Link to="/receipt" className="btn-primary">View Receipt</Link>
        <Link to="/verify" className="btn-ghost">Verify My Vote</Link>
      </div>
    </div>
  )
}
