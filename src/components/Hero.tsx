import { motion } from 'motion/react'
import { CVButton, gradientStyle } from './primitives'
import { ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative pt-14 min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Status pill */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="mb-8 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-xs text-white/60"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        Open to opportunities · PT Merak Chemicals Indonesia · Cilegon, Indonesia
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-5xl md:text-8xl font-semibold tracking-tight leading-[0.9]"
      >
        <span className="text-white block">Your data.</span>
        <span className="block animate-shiny" style={gradientStyle}>Visualized.</span>
      </motion.h1>

      {/* Sub */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mt-8 text-white/60 max-w-lg text-base leading-[1.6]"
      >
        I'm Azhar — a Data Analyst & BI Developer who ships production Power BI dashboards
        that turn messy multi-source data into executive-grade decisions. GPA 3.57.
        Published researcher. Petrochemicals to healthcare.
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="mt-10 flex flex-col sm:flex-row items-center gap-4"
      >
        <CVButton label="Download CV" />
        <button
          onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          className="group inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
        >
          View my work
          <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
        </button>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="mt-16 grid grid-cols-3 gap-8 md:gap-16 text-center"
      >
        {[
          { val: '600+', label: 'Producer datasets mapped' },
          { val: '1M+', label: 'Healthcare records cleaned' },
          { val: '6', label: 'Production dashboards shipped' },
        ].map(stat => (
          <div key={stat.label}>
            <div className="text-2xl md:text-3xl font-semibold text-white">{stat.val}</div>
            <div className="mt-1 text-xs text-white/40 leading-tight max-w-[120px] mx-auto">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
