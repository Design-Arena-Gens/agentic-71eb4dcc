"use client"

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

export interface WorkItem {
  title: string
  role: string
  year: string
  url?: string
  colorFrom: string
  colorTo: string
}

export default function WorkCard({ item }: { item: WorkItem }) {
  return (
    <motion.a
      href={item.url || '#'}
      target={item.url ? '_blank' : undefined}
      rel={item.url ? 'noopener noreferrer' : undefined}
      initial={{ y: 10, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      whileHover={{ scale: 1.02 }}
      className="group rounded-xl overflow-hidden fade-border block"
    >
      <div
        className="card-surface aspect-[16/9] w-full relative"
        style={{
          backgroundImage: `linear-gradient(135deg, ${item.colorFrom}, ${item.colorTo})`,
        }}
      >
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-0 left-0 right-0 p-5 flex items-center justify-between">
          <div>
            <h3 className="font-serif text-lg">{item.title}</h3>
            <p className="text-textSecondary text-xs font-mono">{item.role} ? {item.year}</p>
          </div>
          <ExternalLink className="opacity-0 group-hover:opacity-100 transition-opacity w-5 h-5" />
        </div>
      </div>
    </motion.a>
  )
}
