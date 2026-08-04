import React from 'react'

export default function About() {
  return (
    <section id="about" className="py-20 border-t border-sky-100 dark:border-ink-800">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-[auto,1fr] gap-10 items-start">
        <p className="font-mono text-sm text-sky-600 dark:text-sky-400 md:[writing-mode:vertical-rl] md:rotate-180 whitespace-nowrap">
          À_propos
        </p>

        <div className="max-w-2xl">
          <h2 className="font-display font-bold text-3xl mb-6">À propos de moi</h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            Développeur Full Stack, je conçois et je construis des applications complètes —
            de l'interface qu'on touche à l'infrastructure qu'on ne voit pas. J'aime comprendre
            un problème en profondeur avant d'écrire la première ligne de code, et livrer des
            produits robustes, du prototype jusqu'à la mise en production.
          </p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            Mon terrain de jeu va du web (React, Node.js, PHP) au desktop (Electron) et même aux
            applications mobiles (Github Action), avec l'IA comme outil du quotidien pour aller plus vite
            et mieux structurer mes projets.
          </p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Jeune diplomé et motivé.
          </p>
        </div>
      </div>
    </section>
  )
}
