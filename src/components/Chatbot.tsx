import { useState, useRef, useEffect } from 'react'
import { IoChatbubbleEllipses, IoClose, IoSend, IoPersonCircle } from 'react-icons/io5'
import { useNavigate } from 'react-router-dom'
import type { ChatMessage } from '../types'
import { genId } from '../lib/crypto'

const QUICK_REPLIES = ['How do I vote?', 'Verify my vote', 'Am I registered?', 'Talk to a human']

function reply(input: string, nav: (p: string) => void): string {
  const q = input.toLowerCase()
  if (q.includes('vote') && (q.includes('how') || q.includes('booth'))) {
    nav('/how-to-vote')
    return "I've opened the 'How to Vote' guide for you. In short: register, verify your account, then cast your ballot in the Voting Booth — one session, all positions."
  }
  if (q.includes('verify')) {
    nav('/verify')
    return "I've opened the Verify page. Paste your receipt code there (looks like TV-2027-XXXX-XXXX-XXXX) and I'll confirm it was recorded — without revealing your choice."
  }
  if (q.includes('registered') || q.includes('registration')) {
    nav('/dashboard')
    return 'Check your registration status on your Dashboard — it shows Pending, Approved, or Rejected along with your assigned polling station.'
  }
  if (q.includes('otp')) {
    return "If your OTP isn't arriving: check your phone/email spam folder, wait 60 seconds, then tap 'Resend code'. Still stuck? I can escalate this to human support."
  }
  if (q.includes('candidate')) {
    nav('/candidates')
    return "Here's the Candidates page — you can filter by position, county, or party."
  }
  if (q.includes('human') || q.includes('support') || q.includes('escalate')) {
    return "I've logged a support ticket for you. A human agent will follow up via the email on your account. (Demo mode — no real ticket is sent.)"
  }
  if (q.includes('result')) {
    nav('/results')
    return "Here are the live results. Note: totals only appear once the election admin publishes them."
  }
  return "I'm Rafiki, your TRUEVOTE guide 🛡️ I can help with registration, voting, verifying receipts, or finding candidates. What do you need?"
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: genId('m'), role: 'bot', text: "Hi, I'm Rafiki — your TRUEVOTE guide. Ask me anything about registering, voting, or verifying your receipt.", timestamp: Date.now() },
  ])
  const nav = useNavigate()
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, open])

  const send = (text: string) => {
    if (!text.trim()) return
    const userMsg: ChatMessage = { id: genId('m'), role: 'user', text, timestamp: Date.now() }
    setMessages((m) => [...m, userMsg])
    setInput('')
    setTimeout(() => {
      const botText = reply(text, nav)
      setMessages((m) => [...m, { id: genId('m'), role: 'bot', text: botText, timestamp: Date.now() }])
    }, 400)
  }

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 right-5 z-50 rounded-full bg-trust text-white p-4 shadow-xl hover:bg-blue-700 transition"
        aria-label="Open Rafiki chatbot"
      >
        {open ? <IoClose size={24} /> : <IoChatbubbleEllipses size={24} />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-[min(360px,90vw)] h-[min(500px,70vh)] card flex flex-col shadow-2xl overflow-hidden">
          <div className="bg-navy text-white px-4 py-3 flex items-center gap-2">
            <IoPersonCircle size={24} />
            <div>
              <p className="font-semibold text-sm leading-tight">Rafiki</p>
              <p className="text-xs text-slate-300 leading-tight">TRUEVOTE Guide · Online</p>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-3 text-sm">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`rounded-2xl px-3 py-2 max-w-[85%] ${m.role === 'user' ? 'bg-trust text-white rounded-br-sm' : 'bg-slate-100 dark:bg-slate-700 rounded-bl-sm'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <div className="px-3 pb-2 flex flex-wrap gap-1.5">
            {QUICK_REPLIES.map((q) => (
              <button key={q} onClick={() => send(q)} className="text-xs rounded-full border border-slate-300 dark:border-slate-600 px-2.5 py-1 hover:bg-slate-100 dark:hover:bg-slate-700">
                {q}
              </button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(input) }} className="p-2 border-t border-slate-200 dark:border-slate-700 flex gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask Rafiki..." className="input !py-2 flex-1 text-sm" />
            <button type="submit" className="btn-primary !px-3"><IoSend size={16} /></button>
          </form>
        </div>
      )}
    </>
  )
}
