import { Link } from 'react-router-dom'
import { IoShieldCheckmark, IoLogoTwitter, IoLogoFacebook, IoLogoInstagram } from 'react-icons/io5'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-700 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2">
          <div className="flex items-center gap-2 font-heading font-extrabold text-lg mb-2">
            <IoShieldCheckmark className="text-trust" size={22} /> TRUEVOTE
          </div>
          <p className="text-sm text-slate-500 max-w-xs">Your Voice. Verified. Immutable. A secure, transparent platform for national elections.</p>
          <div className="flex gap-3 mt-4 text-slate-400">
            <IoLogoTwitter size={18} /> <IoLogoFacebook size={18} /> <IoLogoInstagram size={18} />
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-3">Platform</h4>
          <ul className="space-y-2 text-sm text-slate-500">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/civic-education">Civic Education</Link></li>
            <li><Link to="/explorer">Blockchain Explorer</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-3">Legal</h4>
          <ul className="space-y-2 text-sm text-slate-500">
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms of Use</Link></li>
            <li><Link to="/accessibility">Accessibility</Link></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-slate-400 pb-6">Powered by TRUEVOTE · © 2027 · Demo build with mock data</div>
    </footer>
  )
}
