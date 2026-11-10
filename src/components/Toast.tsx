import React, { createContext, useCallback, useContext, useState } from 'react'
import { IoCheckmarkCircle, IoAlertCircle, IoInformationCircle, IoClose } from 'react-icons/io5'

type ToastKind = 'success' | 'error' | 'info'
interface ToastItem { id: number; kind: ToastKind; message: string }
interface Ctx { push: (kind: ToastKind, message: string) => void }
const ToastCtx = createContext<Ctx | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])
  const push = useCallback((kind: ToastKind, message: string) => {
    const id = Date.now() + Math.random()
    setItems((s) => [...s, { id, kind, message }])
    setTimeout(() => setItems((s) => s.filter((i) => i.id !== id)), 4500)
  }, [])
  const remove = (id: number) => setItems((s) => s.filter((i) => i.id !== id))

  const icon = { success: <IoCheckmarkCircle className="text-success" size={20} />, error: <IoAlertCircle className="text-danger" size={20} />, info: <IoInformationCircle className="text-trust" size={20} /> }

  return (
    <ToastCtx.Provider value={{ push }}>
      {children}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 w-[min(360px,90vw)]">
        {items.map((i) => (
          <div key={i.id} className="card flex items-start gap-2 p-3 shadow-lg animate-[fadeIn_.2s_ease]">
            {icon[i.kind]}
            <p className="text-sm flex-1">{i.message}</p>
            <button onClick={() => remove(i.id)} className="text-slate-400 hover:text-slate-600"><IoClose size={16} /></button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastCtx)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
