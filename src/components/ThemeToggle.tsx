import { useEffect, useState } from 'react'
import { IoSunny, IoMoon } from 'react-icons/io5'

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => localStorage.getItem('truevote-theme') === 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('truevote-theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <button
      aria-label="Toggle dark mode"
      onClick={() => setDark((d) => !d)}
      className="btn-ghost !px-2.5 !py-2.5"
      title="Toggle theme"
    >
      {dark ? <IoSunny size={18} /> : <IoMoon size={18} />}
    </button>
  )
}
