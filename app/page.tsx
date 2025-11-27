"use client"

import Nav from '@/components/Nav'
import ThreeScene from '@/components/ThreeScene'
import Footer from '@/components/Footer'
import WorkCard, { type WorkItem } from '@/components/WorkCard'
import { motion } from 'framer-motion'

const works: WorkItem[] = [
  { title: 'NEON CITY ? Short Cut', role: 'Lead Editor', year: '2025', url: '#', colorFrom: 'rgba(0, 209, 255, 0.35)', colorTo: 'rgba(255,255,255,0.10)' },
  { title: 'RHYTHM OF LIGHT', role: 'Color & Edit', year: '2024', url: '#', colorFrom: 'rgba(0, 209, 255, 0.25)', colorTo: 'rgba(255,255,255,0.08)' },
  { title: 'ECHO FRAGMENTS', role: 'Editor', year: '2024', url: '#', colorFrom: 'rgba(0, 209, 255, 0.30)', colorTo: 'rgba(255,255,255,0.12)' },
  { title: 'FRAME BY FRAME', role: 'Assistant Editor', year: '2023', url: '#', colorFrom: 'rgba(0, 209, 255, 0.28)', colorTo: 'rgba(255,255,255,0.10)' },
]

export default function Page() {
  return (
    <main>
      <Nav />
      <section className="relative min-h-[92vh] flex items-center">
        <ThreeScene />
        <div className="section">
          <div className="mt-32 sm:mt-40 md:mt-48">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl tracking-tight"
            >
              <span className="accent-glow">JESHUA DAVID</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-4 text-textSecondary font-mono"
            >
              Video Editor & Visual Storyteller
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-6 max-w-2xl text-sm sm:text-base text-textSecondary/90 font-sans"
            >
              Editorial typography meets cinematic 3D. I cut narratives with rhythm and design frames with intention.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-8 flex items-center gap-4"
            >
              <a href="#work" className="px-5 py-2 rounded-lg bg-accentGlow/15 text-white border border-white/10 hover:bg-accentGlow/25 transition-colors font-mono text-sm">View Selected Work</a>
              <a href="#contact" className="px-5 py-2 rounded-lg border border-white/10 hover:bg-white/10 transition-colors font-mono text-sm">Get in Touch</a>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="work" className="section mt-24">
        <h2 className="font-serif text-3xl tracking-tight mb-6">Selected Work</h2>
        <p className="text-textSecondary font-sans max-w-2xl mb-8">A curated selection ? commercial, short-form, and experimental pieces where editorial pacing, sound, and color drive the story.</p>
        <div className="grid sm:grid-cols-2 gap-6">
          {works.map((item) => (
            <WorkCard key={item.title} item={item} />
          ))}
        </div>
      </section>

      <section id="about" className="section mt-24">
        <h2 className="font-serif text-3xl tracking-tight mb-6">About</h2>
        <div className="rounded-xl fade-border card-surface p-6">
          <p className="text-textSecondary font-sans leading-relaxed">
            I?m a video editor focused on rhythm, texture, and narrative flow. My work spans branded spots, music-driven edits, and visual essays.
            I shape stories by balancing timing with negative space ? letting frames breathe where they need to.
          </p>
          <p className="text-textSecondary font-mono text-sm mt-4">Tools: Premiere Pro, DaVinci Resolve, After Effects, Pro Tools</p>
        </div>
      </section>

      <section id="contact" className="section mt-24">
        <h2 className="font-serif text-3xl tracking-tight mb-6">Contact</h2>
        <div className="rounded-xl fade-border card-surface p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-textSecondary font-sans">Available for freelance editorial and collaborations worldwide.</p>
          <a href="mailto:hello@jeshuadavid.editor" className="px-5 py-2 rounded-lg bg-accentGlow/15 text-white border border-white/10 hover:bg-accentGlow/25 transition-colors font-mono text-sm">hello@jeshuadavid.editor</a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
