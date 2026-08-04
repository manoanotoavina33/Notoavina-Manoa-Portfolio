import React from 'react'
import { ExternalLink, ImageOff } from 'lucide-react'
import projects from '../data/projects.json'

export default function Projects() {
  return (
    <section id="projects" className="py-20 border-t border-sky-100 dark:border-ink-800">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="font-display font-bold text-3xl mb-10">Projets</h2>

        {projects.length === 0 && (
          <p className="text-slate-500 dark:text-slate-400 font-mono text-sm">
            // aucun projet pour l'instant — ajoute une entrée dans src/data/projects.json
          </p>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article
              key={p.id}
              className="group rounded-xl border border-sky-100 dark:border-ink-700 bg-white dark:bg-ink-800 overflow-hidden hover:shadow-glow transition-shadow flex flex-col"
            >
              <div className="aspect-video bg-sky-50 dark:bg-ink-700 flex items-center justify-center overflow-hidden">
                {p.screenshot ? (
                  <img src={p.screenshot} alt={`Capture d'écran de ${p.title}`} className="w-full h-full object-cover" />
                ) : (
                  <ImageOff className="text-sky-300 dark:text-sky-700" size={32} />
                )}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-display font-semibold text-lg mb-1.5">{p.title}</h3>
                {p.stack && (
                  <p className="font-mono text-xs text-sky-500 dark:text-sky-400 mb-2">{p.stack}</p>
                )}
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 flex-1">{p.description}</p>

                <div className="pt-3 border-t border-sky-50 dark:border-ink-700">
                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      Voir le projet <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="text-xs text-slate-400 dark:text-slate-500">Pas de lien public</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
