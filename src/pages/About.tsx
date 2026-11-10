import { IoShieldCheckmark, IoPeople, IoGlobe } from 'react-icons/io5'

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl md:text-4xl font-extrabold mb-4">About TRUEVOTE</h1>
      <p className="text-slate-600 dark:text-slate-300 max-w-2xl mb-10">
        TRUEVOTE is a national-grade online voting platform built to make elections secure, transparent, and
        accessible to every eligible citizen — from any device, anywhere. This build runs on mock data so you can
        explore the entire experience safely before connecting a real electoral roll.
      </p>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { icon: <IoShieldCheckmark className="text-trust" size={28} />, title: 'Secure by design', body: 'Every vote is hashed, chained, and tamper-evident — separated entirely from voter identity.' },
          { icon: <IoPeople className="text-success" size={28} />, title: 'Built for citizens', body: 'Simple registration, clear ballots, and a receipt you can verify without revealing your choice.' },
          { icon: <IoGlobe className="text-warning" size={28} />, title: 'Open & transparent', body: 'A public blockchain explorer and live results portal keep the process visible to everyone.' },
        ].map((f) => (
          <div key={f.title} className="card p-6">
            {f.icon}
            <h3 className="font-heading font-bold mt-3 mb-1.5">{f.title}</h3>
            <p className="text-sm text-slate-500">{f.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
