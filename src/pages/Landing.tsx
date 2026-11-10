import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
  IoShieldCheckmark, IoLockClosed, IoPeople, IoGitNetwork, IoEyeOff, IoPulse,
  IoPersonAdd, IoCheckboxOutline, IoQrCode, IoArrowForward, IoChevronDown,
} from 'react-icons/io5'
import { useStore } from '../store/store'
import { useI18n } from '../i18n/I18nContext'

function useCountdown(targetMs: number) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const diff = Math.max(0, targetMs - now)
  const d = Math.floor(diff / 86400000)
  const h = Math.floor((diff % 86400000) / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const s = Math.floor((diff % 60000) / 1000)
  return { d, h, m, s }
}

const faqPreview = [
  { q: 'Is my vote anonymous?', a: 'Yes — your identity is hashed with a random salt before it ever touches a vote record.' },
  { q: 'Can I change my vote?', a: 'No. Once submitted it is written into the ledger permanently.' },
  { q: 'How do I verify my vote?', a: 'Use your receipt code on the Verify page — no login required.' },
]

export default function Landing() {
  const { t } = useI18n()
  const election = useStore((s) => s.election)
  const voters = useStore((s) => s.voters)
  const votes = useStore((s) => s.votes)
  const blocks = useStore((s) => s.blocks)
  const candidates = useStore((s) => s.candidates.filter((c) => c.status === 'approved' && c.positionId === 'pos_president'))
  const parties = useStore((s) => s.parties)
  const countdown = useCountdown(election.endAt)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const countiesReporting = new Set(votes.map((v) => v.voterHash.slice(0, 2))).size

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy to-blue-900 text-white">
        <div className="absolute inset-0 opacity-20 [background:radial-gradient(circle_at_20%_20%,white,transparent_35%),radial-gradient(circle_at_80%_60%,white,transparent_30%)]" />
        <div className="relative max-w-6xl mx-auto px-4 py-24 md:py-32 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading text-4xl md:text-6xl font-extrabold leading-tight">
            {t('hero_title')}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-5 text-lg text-slate-200 max-w-2xl mx-auto">
            {t('hero_sub')}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/register" className="btn-primary !px-6 !py-3">{t('register')} <IoArrowForward /></Link>
            <Link to="/how-to-vote" className="btn-ghost !px-6 !py-3 !text-white !border-white/30 hover:!bg-white/10">How It Works</Link>
            <Link to="/verify" className="btn-ghost !px-6 !py-3 !text-white !border-white/30 hover:!bg-white/10">Verify My Vote</Link>
          </motion.div>
          <div className="mt-10 flex flex-wrap justify-center gap-4 text-xs text-slate-300">
            {['SSL Secured', 'ISO 27001 Aligned', 'Blockchain-Verified', 'End-to-End Encrypted'].map((b) => (
              <span key={b} className="flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5"><IoShieldCheckmark /> {b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Live stats */}
      <section className="bg-navy/95 text-white">
        <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ['Registered Voters', voters.filter((v) => v.role === 'voter').length.toLocaleString()],
            ['Votes Cast', votes.length.toLocaleString()],
            ['Counties Reporting', `${countiesReporting}/3`],
            ['Blockchain Blocks', blocks.length.toLocaleString()],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-2xl md:text-3xl font-heading font-extrabold">{value}</p>
              <p className="text-xs text-slate-300 mt-1">{label}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-[11px] text-slate-400 pb-4">Live figures from this demo's mock dataset — they grow as you register and vote.</p>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-center mb-10">How It Works</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            [<IoPersonAdd key="1" size={22} />, 'Register', 'ID + phone + OTP'],
            [<IoShieldCheckmark key="2" size={22} />, 'Verify', 'Biometric + OTP'],
            [<IoCheckboxOutline key="3" size={22} />, 'Vote', 'All positions, one session'],
            [<IoQrCode key="4" size={22} />, 'Verify Receipt', 'QR + code'],
          ].map(([icon, title, sub], i) => (
            <div key={title as string} className="card p-6 text-center relative">
              <div className="w-12 h-12 mx-auto rounded-xl bg-trust/10 text-trust flex items-center justify-center mb-3">{icon}</div>
              <h3 className="font-heading font-bold">{i + 1}. {title as string}</h3>
              <p className="text-sm text-slate-500 mt-1">{sub as string}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Security showcase */}
      <section className="bg-slate-50 dark:bg-slate-800/40 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-center mb-10">Security You Can Verify</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              [<IoLockClosed key="a" />, 'End-to-end encryption'],
              [<IoPeople key="b" />, 'One vote per citizen'],
              [<IoGitNetwork key="c" />, 'Blockchain ledger'],
              [<IoEyeOff key="d" />, 'Zero-knowledge receipts'],
              [<IoPulse key="e" />, '24/7 monitoring'],
            ].map(([icon, label]) => (
              <div key={label as string} className="card p-5 flex flex-col items-center text-center gap-2">
                <div className="text-trust text-xl">{icon}</div>
                <p className="text-sm font-medium">{label as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidates preview */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold">Meet the Candidates</h2>
          <Link to="/candidates" className="text-trust text-sm font-semibold flex items-center gap-1">See all <IoArrowForward size={14} /></Link>
        </div>
        <div className="flex gap-5 overflow-x-auto pb-2 -mx-4 px-4">
          {candidates.map((c) => {
            const party = parties.find((p) => p.id === c.partyId)
            return (
              <div key={c.id} className="card min-w-[220px] p-5 flex-shrink-0">
                <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-heading font-bold text-xl" style={{ background: party?.color }}>
                  {c.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <p className="font-semibold text-center">{c.name}</p>
                <p className="text-xs text-slate-500 text-center">{party?.name}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Countdown */}
      <section className="bg-navy text-white py-16 text-center">
        <h2 className="font-heading text-2xl font-extrabold mb-6">Polls close in</h2>
        <div className="flex justify-center gap-4">
          {[[countdown.d, 'Days'], [countdown.h, 'Hours'], [countdown.m, 'Min'], [countdown.s, 'Sec']].map(([v, l]) => (
            <div key={l as string} className="w-20 card !bg-white/10 !border-white/20 py-3">
              <p className="text-2xl font-heading font-extrabold">{String(v).padStart(2, '0')}</p>
              <p className="text-[10px] text-slate-300">{l as string}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-20">
        <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-center mb-8">Common Questions</h2>
        <div className="space-y-3">
          {faqPreview.map((f, i) => (
            <div key={f.q} className="card overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between px-5 py-4 text-left font-medium">
                {f.q}
                <IoChevronDown className={`transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === i && <div className="px-5 pb-4 text-sm text-slate-500">{f.a}</div>}
            </div>
          ))}
        </div>
        <div className="text-center mt-6">
          <Link to="/faq" className="text-trust text-sm font-semibold">View full FAQ →</Link>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 pb-20 text-center">
        <div className="card p-10 bg-gradient-to-br from-trust/10 to-transparent">
          <h3 className="font-heading text-xl font-extrabold mb-2">Ready to make your voice count?</h3>
          <p className="text-slate-500 mb-5">Registration takes about two minutes.</p>
          <Link to="/register" className="btn-primary !px-6 !py-3">Register to Vote</Link>
        </div>
      </section>
    </div>
  )
}
