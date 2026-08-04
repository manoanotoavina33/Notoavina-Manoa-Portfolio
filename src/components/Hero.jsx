import React from 'react'
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react'

export default function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        {/* Left: code-object signature */}
        <div>
          <p className="font-mono text-sm text-sky-600 dark:text-sky-400 mb-4">
            Bienvenue sur mon portfolio
          </p>

          <div className="font-mono text-sm sm:text-base leading-relaxed rounded-xl border border-sky-200 dark:border-ink-700 bg-white/70 dark:bg-ink-800/70 shadow-glow p-5 mb-8">
            <p><span className="text-purple-500 dark:text-purple-400">const</span> <span className="text-sky-700 dark:text-sky-300">developer</span> = {'{'}</p>
            <p className="pl-4"><span className="text-sky-600 dark:text-sky-400">nom</span>: <span className="text-emerald-600 dark:text-emerald-400">"Manoa NOTOAVINA"</span>,</p>
            <p className="pl-4"><span className="text-sky-600 dark:text-sky-400">role</span>: <span className="text-emerald-600 dark:text-emerald-400">"Développeur Full Stack"</span>,</p>
            <p className="pl-4"><span className="text-sky-600 dark:text-sky-400">stack</span>: [<span className="text-emerald-600 dark:text-emerald-400">"React"</span>, <span className="text-emerald-600 dark:text-emerald-400">"Node.js"</span>, <span className="text-emerald-600 dark:text-emerald-400">"PHP"</span>, <span className="text-emerald-600 dark:text-emerald-400">"TypeScript"</span>],</p>
            <p className="pl-4"><span className="text-sky-600 dark:text-sky-400">disponible</span>: <span className="text-orange-500">true</span>,</p>
            <p>{'}'}<span className="animate-blink text-sky-500">▌</span></p>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl leading-tight mb-4">
           Développeur Full Stack passionné, je conçois des applications web, mobiles et desktop modernes.
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-lg mb-8 max-w-lg">
            Développeur Full Stack — du prototype à la mise en production, sur le web comme sur le desktop.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-sky-500 text-white font-medium hover:bg-sky-600 transition-colors shadow-glow"
            >
              Voir mes projets <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-sky-300 dark:border-sky-700 text-sky-700 dark:text-sky-300 font-medium hover:bg-sky-50 dark:hover:bg-ink-800 transition-colors"
            >
              Me contacter
            </a>
          </div>

          <div className="flex items-center gap-4 mt-8 text-slate-400 dark:text-slate-500">
            <a href="https://github.com/manoanotoavina33" aria-label="GitHub" className="hover:text-sky-500 transition-colors"><Github size={20} /></a>
            <a href="www.linkedin.com/in/manoa-notoavina" aria-label="LinkedIn" className="hover:text-sky-500 transition-colors"><Linkedin size={20} /></a>
            <a href="#contact" aria-label="Email" className="hover:text-sky-500 transition-colors"><Mail size={20} /></a>
          </div>
        </div>

        {/* Photo */}
        <div className="relative flex justify-center md:justify-end">
          <div className="absolute -inset-6 bg-sky-400/20 dark:bg-sky-500/10 rounded-[2rem] blur-2xl" aria-hidden="true" />
          <div className="relative w-64 sm:w-80 aspect-[3/4] rounded-[2rem] overflow-hidden border-2 border-sky-300/60 dark:border-sky-700/60 shadow-glow animate-floatSlow">
            <img
              src="/profile.png"
              alt="Portrait du développeur, bras croisés"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
