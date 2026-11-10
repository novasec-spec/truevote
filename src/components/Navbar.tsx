import { Link, NavLink, useNavigate } from 'react-router-dom'
import { IoShieldCheckmark, IoMenu, IoClose, IoLanguage } from 'react-icons/io5'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'
import { useI18n } from '../i18n/I18nContext'
import { useStore } from '../store/store'

const links = [
  { to: '/', label: 'nav_home' as const },
  { to: '/how-to-vote', label: 'nav_how' as const },
  { to: '/candidates', label: 'nav_candidates' as const },
  { to: '/results', label: 'nav_results' as const },
  { to: '/verify', label: 'nav_verify' as const },
  { to: '/faq', label: 'nav_faq' as const },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { t, lang, setLang } = useI18n()
  const nav = useNavigate()
  const currentUser = useStore((s) => s.currentUser())
  const logout = useStore((s) => s.logout)

  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200/60 dark:border-slate-700/60 bg-white/80 dark:bg-surfacedark/80">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-heading font-extrabold text-lg text-navy dark:text-white">
          <IoShieldCheckmark className="text-trust" size={26} />
          TRUEVOTE
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `text-sm font-medium hover:text-trust transition ${isActive ? 'text-trust' : 'text-slate-600 dark:text-slate-300'}`}>
              {t(l.label)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <button onClick={() => setLang(lang === 'en' ? 'sw' : 'en')} className="btn-ghost !px-2.5 !py-2.5" title="Switch language">
            <IoLanguage size={18} />
            <span className="text-xs font-bold">{lang.toUpperCase()}</span>
          </button>
          <ThemeToggle />
          {currentUser ? (
            <>
              <Link to={currentUser.role === 'admin' ? '/admin' : '/dashboard'} className="btn-ghost">Dashboard</Link>
              <button onClick={() => { logout(); nav('/') }} className="btn-primary">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">{t('login')}</Link>
              <Link to="/register" className="btn-primary">{t('register')}</Link>
            </>
          )}
        </div>

        <button className="lg:hidden btn-ghost !px-2.5 !py-2.5" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          {open ? <IoClose size={20} /> : <IoMenu size={20} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-700 px-4 py-3 flex flex-col gap-3">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-sm font-medium">{t(l.label)}</NavLink>
          ))}
          <div className="flex gap-2 pt-2">
            <ThemeToggle />
            <button onClick={() => setLang(lang === 'en' ? 'sw' : 'en')} className="btn-ghost">{lang.toUpperCase()}</button>
          </div>
          {currentUser ? (
            <>
              <Link to={currentUser.role === 'admin' ? '/admin' : '/dashboard'} onClick={() => setOpen(false)} className="btn-ghost w-full">Dashboard</Link>
              <button onClick={() => { logout(); setOpen(false); nav('/') }} className="btn-primary w-full">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="btn-ghost w-full">{t('login')}</Link>
              <Link to="/register" onClick={() => setOpen(false)} className="btn-primary w-full">{t('register')}</Link>
            </>
          )}
        </div>
      )}
    </header>
  )
}
