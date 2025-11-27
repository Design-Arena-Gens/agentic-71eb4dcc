"use client"

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Nav() {
  return (
    <div className="fixed top-0 inset-x-0 z-30">
      <div className="section">
        <div className="mt-6 flex items-center justify-between rounded-xl fade-border card-surface px-5 py-3">
          <Link href="#" className="font-serif text-xl tracking-wide">
            <span className="accent-glow">JESHUA DAVID</span>
          </Link>
          <nav className="text-sm text-textSecondary font-mono">
            <motion.a whileHover={{ color: '#EDEDED' }} href="#work" className="px-3">Work</motion.a>
            <motion.a whileHover={{ color: '#EDEDED' }} href="#about" className="px-3">About</motion.a>
            <motion.a whileHover={{ color: '#EDEDED' }} href="#contact" className="px-3">Contact</motion.a>
          </nav>
        </div>
      </div>
    </div>
  )
}
