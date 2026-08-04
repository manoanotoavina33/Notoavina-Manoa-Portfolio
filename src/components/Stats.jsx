import React from 'react'

// Statistiques provisoires — remplace ces valeurs par tes vraies données
// (projets livrés, années d'expérience, clients, etc.)
const STATS = [
  { value: '10+', label: 'Projets réalisés' },
  { value: '2+', label: "Années d'expérience" },
  { value: '5+', label: 'Technologies maîtrisées' },
  { value: '90%', label: 'Projets livrés à temps' },
]

export default function Stats() {
  return (
    <section className="py-14 bg-sky-50/60 dark:bg-ink-800/40 border-y border-sky-100 dark:border-ink-800">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-gradient">{s.value}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
