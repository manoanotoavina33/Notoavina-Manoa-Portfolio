import React from 'react'
import { Mail, Phone, Github, Linkedin } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-20 border-t border-sky-100 dark:border-ink-800">
      <div className="max-w-6xl mx-auto px-4">
        <div className="rounded-2xl bg-sky-500 text-white p-10 md:p-14 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-56 h-56 bg-white/10 rounded-full blur-2xl" />
          <div className="relative">
            <p className="font-mono text-sm text-sky-100 mb-3">// discutons de ton projet</p>
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-6 max-w-xl">
              Une idée à construire ? Écris-moi.
            </h2>
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:notoavinamanoa33@email.com"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-sky-600 font-medium hover:bg-sky-50 transition-colors"
              >
                <Mail size={18} /> notoavinamanoa33@gmail.com
              </a>
              <a
                href="tel:+261 34 65 861 96"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/40 text-white font-medium hover:bg-white/10 transition-colors"
              >
                <Phone size={18} /> +261 34 65 861 96
              </a>
            </div>
            <div className="flex items-center gap-5 mt-8 text-sky-100">
              <a href="https://github.com/manoanotoavina33" aria-label="GitHub" className="hover:text-white transition-colors"><Github size={20} /></a>
              <a href="www.linkedin.com/in/manoa-notoavina" aria-label="LinkedIn" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
