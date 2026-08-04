import React, { useState } from 'react'
import { Sun, Moon, Menu, X } from 'lucide-react'

const TABS = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'about', label: 'A propos' },
  { id: 'skills', label: 'Compétences' },
  { id: 'projects', label: 'Projets' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('accueil')

  const go = (id) => {
    setActive(id)
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-sky-200/60 dark:border-sky-900/60 bg-white/80 dark:bg-ink-900/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4">
        {/* window chrome bar */}
        <div className="flex items-center justify-between h-11 border-b border-sky-100 dark:border-ink-700">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
            <span className="ml-3 font-mono text-xs text-sky-700/70 dark:text-sky-300/60 hidden sm:inline">
              ~notoavina manoa
            </span>
          </div>
          <button
            onClick={toggleTheme}
            aria-label="Basculer le thème sombre/clair"
            className="p-1.5 rounded-md text-sky-600 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-ink-700 transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        {/* tab bar */}
        <div className="flex items-center justify-between h-12">
          <nav className="hidden md:flex items-center h-full">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => go(t.id)}
                className={`h-full px-4 font-mono text-[13px] border-r border-sky-100 dark:border-ink-700 transition-colors relative
                  ${active === t.id
                    ? 'text-sky-600 dark:text-sky-300 bg-sky-50 dark:bg-ink-800'
                    : 'text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-300 hover:bg-sky-50/60 dark:hover:bg-ink-800/60'}`}
              >
                {t.label}
                {active === t.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-500" />
                )}
              </button>
            ))}
          </nav>

          <button
            className="md:hidden p-2 text-sky-600 dark:text-sky-300"
            onClick={() => setOpen((o) => !o)}
            aria-label="Ouvrir le menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-3 flex flex-col">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => go(t.id)}
                className="text-left font-mono text-sm py-2.5 px-2 text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-300"
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
