import React from 'react'
import {
  SiNodedotjs, SiElectron, SiPhp, SiReact, SiTypescript, SiGithub, SiVercel,
  SiMysql, SiSqlite, SiPostgresql, SiHtml5, SiCss, SiTailwindcss, SiJavascript,
  SiCplusplus, SiPython,
} from 'react-icons/si'
import { Sparkles, Coffee, Cpu, FileCode2, Paintbrush, Palette } from 'lucide-react'

// Groupées par domaine 
const SKILL_GROUPS = [
  {
    title: 'IA & Productivité',
    items: [{ icon: Sparkles, label: "Maîtrise de l'IA", color: 'text-sky-500' }],
  },
  {
    title: 'Frontend',
    items: [
      { icon: SiReact, label: 'React', color: 'text-sky-500' },
      { icon: SiTypescript, label: 'TypeScript', color: 'text-blue-500' },
      { icon: SiJavascript, label: 'JavaScript', color: 'text-yellow-500' },
      { icon: SiHtml5, label: 'HTML', color: 'text-orange-500' },
      { icon: SiCss, label: 'CSS', color: 'text-blue-500' },
      { icon: SiTailwindcss, label: 'Tailwind CSS', color: 'text-sky-400' },
    ],
  },
  {
    title: 'Backend & Runtime',
    items: [
      { icon: SiNodedotjs, label: 'Node.js', color: 'text-green-600' },
      { icon: SiPhp, label: 'PHP', color: 'text-indigo-500' },
      { icon: SiElectron, label: 'Electron', color: 'text-sky-600' },
    ],
  },
  {
    title: 'Bases de données',
    items: [
      { icon: SiMysql, label: 'MySQL', color: 'text-blue-600' },
      { icon: SiSqlite, label: 'SQLite', color: 'text-sky-700' },
      { icon: SiPostgresql, label: 'PostgreSQL', color: 'text-blue-500' },
    ],
  },
  {
    title: 'Outils & Déploiement',
    items: [
      { icon: SiGithub, label: 'GitHub', color: 'text-slate-700 dark:text-slate-200' },
      { icon: SiVercel, label: 'Vercel', color: 'text-slate-700 dark:text-slate-200' },
    ],
  },
  {
    title: 'Langages & Firmware',
    items: [
      { icon: FileCode2, label: 'C', color: 'text-blue-400' },
      { icon: SiCplusplus, label: 'C++ (firmware)', color: 'text-blue-600' },
      { icon: FileCode2, label: 'Delphi', color: 'text-orange-400' },
      { icon: FileCode2, label: 'Visual Basic', color: 'text-indigo-400' },
      { icon: SiPython, label: 'Python (notions)', color: 'text-yellow-500' },
      { icon: Coffee, label: 'Java (notions)', color: 'text-red-500' },
    ],
  },
  {
    title: 'Design',
    items: [
      { icon: Palette, label: 'Canva', color: 'text-sky-400' },
      { icon: Paintbrush, label: 'Photoshop', color: 'text-blue-500' },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 border-t border-sky-100 dark:border-ink-800">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-10">
          <Cpu className="text-sky-500" size={20} />
          <h2 className="font-display font-bold text-3xl">Compétences</h2>
        </div>

        <div className="space-y-10">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="font-mono text-xs uppercase tracking-wider text-sky-500 dark:text-sky-400 mb-4">
                {group.title}
              </p>
              <div className="flex flex-wrap gap-3">
                {group.items.map(({ icon: Icon, label, color }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-sky-100 dark:border-ink-700 bg-white dark:bg-ink-800 hover:border-sky-300 dark:hover:border-sky-700 hover:-translate-y-0.5 transition-all shadow-sm"
                  >
                    <Icon className={color} size={18} />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
