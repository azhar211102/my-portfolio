import { motion } from 'motion/react'
import { Menu } from 'lucide-react'
import { useState } from 'react'
import { LogoMark, CVButton } from './primitives'

const links = ['About', 'Experience', 'Projects', 'Skills', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 h-14 border-b border-white/10 bg-black/40 backdrop-blur-md"
    >
      <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between">
        <LogoMark className="w-7 h-7" />

        <div className="hidden md:flex items-center gap-8">
          {links.map((link, i) => (
            <motion.button
              key={link}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
              onClick={() => scrollTo(link)}
              className="text-white/70 text-sm font-medium hover:text-white transition-colors"
            >
              {link}
            </motion.button>
          ))}
        </div>

        <div className="hidden md:block">
          <CVButton />
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center"
        >
          <Menu className="w-4 h-4" />
        </button>
      </div>

      {open && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black/90 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex flex-col gap-3">
          {links.map(link => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-left text-white/80 text-sm font-medium py-2 border-b border-white/5"
            >
              {link}
            </button>
          ))}
          <div className="pt-2">
            <CVButton full />
          </div>
        </div>
      )}
    </motion.nav>
  )
}
