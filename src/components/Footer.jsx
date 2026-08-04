import React from 'react'

export default function Footer() {
  return (
    <footer className="py-8 border-t border-sky-100 dark:border-ink-800">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-400 dark:text-slate-500">
        <p className="font-mono">© {new Date().getFullYear()} — Manoa Notoavina. Tous droits réservés.</p>
        <p className="font-mono">Andao raha sahy!!</p>
      </div>
    </footer>
  )
}
