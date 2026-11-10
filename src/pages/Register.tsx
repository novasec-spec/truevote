import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IoArrowBack, IoArrowForward, IoCheckmarkCircle } from 'react-icons/io5'
import { useStore } from '../store/store'
import { useToast } from '../components/Toast'

const STEPS = ['Identity', 'Contact', 'Location', 'Security', 'Review']

export default function Register() {
  const [step, setStep] = useState(0)
  const nav = useNavigate()
  const toast = useToast()
  const geo = useStore((s) => s.geo)
  const registerVoter = useStore((s) => s.registerVoter)

  const [form, setForm] = useState({
    fullName: '', nationalId: '', dob: '', gender: 'Female',
    email: '', phone: '',
    countyId: geo.counties[0].id, constituencyId: '', wardId: '', pollingStationId: '',
    password: '', confirmPassword: '', accepted: false,
  })

  const set = (k: string, v: any) => setForm((f) => ({ ...f, [k]: v }))
  const constituencies = geo.constituencies.filter((c) => c.countyId === form.countyId)
  const wards = geo.wards.filter((w) => w.constituencyId === form.constituencyId)
  const stations = geo.pollingStations.filter((p) => p.wardId === form.wardId)

  const strength = (pw: string) => {
    let s = 0
    if (pw.length >= 8) s++
    if (/[A-Z]/.test(pw)) s++
    if (/[0-9]/.test(pw)) s++
    if (/[^A-Za-z0-9]/.test(pw)) s++
    return s
  }

  const canNext = () => {
    if (step === 0) return form.fullName && form.nationalId.length >= 6 && form.dob
    if (step === 1) return /\S+@\S+\.\S+/.test(form.email) && form.phone.length >= 9
    if (step === 2) return form.constituencyId && form.wardId && form.pollingStationId
    if (step === 3) return form.password.length >= 8 && form.password === form.confirmPassword && form.accepted
    return true
  }

  const submit = () => {
    const res = registerVoter({
      nationalId: form.nationalId, fullName: form.fullName, email: form.email, phone: form.phone,
      password: form.password, dob: form.dob, gender: form.gender,
      countyId: form.countyId, constituencyId: form.constituencyId, wardId: form.wardId, pollingStationId: form.pollingStationId,
    })
    if (!res.ok) { toast.push('error', res.error || 'Registration failed'); return }
    toast.push('success', 'Registration successful! You can log in now.')
    nav('/login')
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl font-extrabold mb-2">Register to Vote</h1>
      <p className="text-slate-500 mb-8">Step {step + 1} of {STEPS.length}: {STEPS[step]}</p>

      <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-700 mb-8 overflow-hidden">
        <div className="h-full bg-trust transition-all" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
      </div>

      <div className="card p-6 space-y-4">
        {step === 0 && (
          <>
            <div><label className="label">Full name</label><input className="input" value={form.fullName} onChange={(e) => set('fullName', e.target.value)} /></div>
            <div><label className="label">National ID / Passport</label><input className="input" value={form.nationalId} onChange={(e) => set('nationalId', e.target.value)} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">Date of birth</label><input type="date" className="input" value={form.dob} onChange={(e) => set('dob', e.target.value)} /></div>
              <div><label className="label">Gender</label>
                <select className="input" value={form.gender} onChange={(e) => set('gender', e.target.value)}>
                  <option>Female</option><option>Male</option><option>Other</option>
                </select>
              </div>
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <div><label className="label">Phone number</label><input className="input" placeholder="+2547XXXXXXXX" value={form.phone} onChange={(e) => set('phone', e.target.value)} /></div>
            <div><label className="label">Email</label><input type="email" className="input" value={form.email} onChange={(e) => set('email', e.target.value)} /></div>
            <p className="text-xs text-slate-400">In this demo, OTP verification is simulated — no real SMS/email is sent.</p>
          </>
        )}
        {step === 2 && (
          <>
            <div><label className="label">County</label>
              <select className="input" value={form.countyId} onChange={(e) => { set('countyId', e.target.value); set('constituencyId', ''); set('wardId', ''); set('pollingStationId', '') }}>
                {geo.counties.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div><label className="label">Constituency</label>
              <select className="input" value={form.constituencyId} onChange={(e) => { set('constituencyId', e.target.value); set('wardId', ''); set('pollingStationId', '') }}>
                <option value="">Select...</option>
                {constituencies.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div><label className="label">Ward</label>
              <select className="input" value={form.wardId} onChange={(e) => { set('wardId', e.target.value); set('pollingStationId', '') }}>
                <option value="">Select...</option>
                {wards.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
              </select>
            </div>
            <div><label className="label">Polling station</label>
              <select className="input" value={form.pollingStationId} onChange={(e) => set('pollingStationId', e.target.value)}>
                <option value="">Select...</option>
                {stations.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
          </>
        )}
        {step === 3 && (
          <>
            <div>
              <label className="label">Password</label>
              <input type="password" className="input" value={form.password} onChange={(e) => set('password', e.target.value)} />
              <div className="flex gap-1 mt-2">
                {[0, 1, 2, 3].map((i) => <div key={i} className={`h-1.5 flex-1 rounded-full ${strength(form.password) > i ? ['bg-danger', 'bg-warning', 'bg-warning', 'bg-success'][strength(form.password) - 1] : 'bg-slate-200 dark:bg-slate-700'}`} />)}
              </div>
            </div>
            <div><label className="label">Confirm password</label><input type="password" className="input" value={form.confirmPassword} onChange={(e) => set('confirmPassword', e.target.value)} /></div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.accepted} onChange={(e) => set('accepted', e.target.checked)} />
              I accept the Terms of Use and Privacy Policy
            </label>
          </>
        )}
        {step === 4 && (
          <div className="space-y-2 text-sm">
            <p><span className="text-slate-400">Name:</span> {form.fullName}</p>
            <p><span className="text-slate-400">National ID:</span> {form.nationalId}</p>
            <p><span className="text-slate-400">Email:</span> {form.email}</p>
            <p><span className="text-slate-400">Phone:</span> {form.phone}</p>
            <p><span className="text-slate-400">Location:</span> {geo.counties.find((c) => c.id === form.countyId)?.name} / {constituencies.find((c) => c.id === form.constituencyId)?.name} / {wards.find((w) => w.id === form.wardId)?.name}</p>
            <div className="flex items-center gap-2 text-success pt-2"><IoCheckmarkCircle /> Ready to submit</div>
          </div>
        )}
      </div>

      <div className="flex justify-between mt-6">
        <button disabled={step === 0} onClick={() => setStep((s) => s - 1)} className="btn-ghost"><IoArrowBack /> Back</button>
        {step < STEPS.length - 1 ? (
          <button disabled={!canNext()} onClick={() => setStep((s) => s + 1)} className="btn-primary">Next <IoArrowForward /></button>
        ) : (
          <button onClick={submit} className="btn-success">Submit Registration</button>
        )}
      </div>
    </div>
  )
}
