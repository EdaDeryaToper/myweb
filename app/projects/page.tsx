"use client"

import React from 'react'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations'
import { PROJECTS } from '../themes/atolye/cv'
import { copy, TARGETS } from '../themes/atolye/copy'
import Arm from '../themes/atolye/Arm'
import Simulation from '../themes/atolye/Simulation'
import { ThemeView } from '../themes/theme'
import AtolyeProjects from '../themes/atolye/Projects'

function NeonProjectsPage() {
    const { language } = useLanguage()
    const t = translations[language]

    return (
        <div className="space-y-8 lg:space-y-12">
            <div className="flex items-end gap-6 mb-8 lg:mb-12">
                <h2 className="retro-text-gradient text-4xl sm:text-5xl font-['Syncopate'] uppercase" style={{ lineHeight: '1.2' }}>
                    {t.projects.title}
                </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                {PROJECTS.map(project => (
                    <div
                        key={project.id}
                        className="group relative bg-black/40 border p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-2"
                        style={{ borderColor: 'var(--neon-cyan)' }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'var(--neon-pink)'
                            e.currentTarget.style.boxShadow = '8px 8px 0px var(--neon-pink)'
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'var(--neon-cyan)'
                            e.currentTarget.style.boxShadow = 'none'
                        }}
                    >
                        <div className="relative h-[320px] bg-black overflow-hidden mb-5 border border-white/5">
                            <div className={`neon-sim neon-sim-${project.id}`}>
                                {project.id === 'arm'
                                    ? <Arm target={TARGETS['/']} detailed={false} copy={copy[language].arm} theme="neon" />
                                    : <Simulation id={project.id} title={project.title[language]} still theme="neon" />}
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-[#120422] to-transparent opacity-40 pointer-events-none" />
                        </div>
                        <div className="mb-6">
                            <h3 className="font-['Syncopate'] text-base lg:text-lg font-bold mb-2 uppercase group-hover:text-[var(--neon-pink)] transition-colors"
                                style={{ color: 'var(--neon-cyan)' }}>
                                {project.title[language]}
                            </h3>
                            {project.where && <p className="text-xs font-mono mb-3" style={{ color: 'var(--neon-yellow)' }}>{project.where[language]}</p>}
                            <p className="text-sm text-gray-300 leading-relaxed font-light mb-4">{project.text[language]}</p>
                            <div className="flex flex-wrap gap-2">
                                {project.tech.split(', ').map(tag => (
                                    <span key={tag} className="text-[11px] font-mono border border-white/20 px-2 py-0.5 text-gray-300">
                    {tag}
                  </span>
                                ))}
                            </div>
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-white/5">
                            <div className="flex gap-1">
                                <div className="w-4 h-1" style={{ backgroundColor: 'var(--neon-pink)' }} />
                                <div className="w-4 h-1" style={{ backgroundColor: 'var(--neon-cyan)' }} />
                                <div className="w-4 h-1" style={{ backgroundColor: 'var(--neon-yellow)' }} />
                            </div>
                            <span className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--neon-green)' }}>{project.when[language]}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default function ProjectsPage() {
    return <ThemeView neon={<NeonProjectsPage />} atolye={<AtolyeProjects />} />
}
