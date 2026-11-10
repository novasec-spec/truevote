import React, { createContext, useContext, useState } from 'react'
import { dict, type Lang } from './dict'

interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (key: keyof typeof dict['en']) => string }
const I18nCtx = createContext<Ctx | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>((localStorage.getItem('truevote-lang') as Lang) || 'en')
  const change = (l: Lang) => { setLang(l); localStorage.setItem('truevote-lang', l) }
  const t = (key: keyof typeof dict['en']) => dict[lang][key] ?? dict.en[key]
  return <I18nCtx.Provider value={{ lang, setLang: change, t }}>{children}</I18nCtx.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nCtx)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
