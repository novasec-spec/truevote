import { IoPersonAdd, IoShieldCheckmark, IoCheckboxOutline, IoQrCode } from 'react-icons/io5'

const steps = [
  { icon: <IoPersonAdd size={22} />, title: '1. Register', body: 'Provide your ID, contact details, and location. Verify your phone and email with an OTP.' },
  { icon: <IoShieldCheckmark size={22} />, title: '2. Verify', body: 'Log in and confirm your identity again before entering the voting booth.' },
  { icon: <IoCheckboxOutline size={22} />, title: '3. Vote', body: 'Choose your candidate for each position that applies to you, then review before submitting.' },
  { icon: <IoQrCode size={22} />, title: '4. Verify Receipt', body: 'Get a QR code + receipt code proving your vote was recorded — without revealing your choice.' },
]

export default function HowToVote() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl md:text-4xl font-extrabold mb-2">How to Vote</h1>
      <p className="text-slate-500 mb-10">A step-by-step guide to voting on TRUEVOTE.</p>
      <div className="grid sm:grid-cols-2 gap-6">
        {steps.map((s) => (
          <div key={s.title} className="card p-6">
            <div className="w-11 h-11 rounded-xl bg-trust/10 text-trust flex items-center justify-center mb-3">{s.icon}</div>
            <h3 className="font-heading font-bold mb-1.5">{s.title}</h3>
            <p className="text-sm text-slate-500">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
