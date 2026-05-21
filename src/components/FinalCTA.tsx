import { motion } from 'motion/react'
import { ChevronRight } from 'lucide-react'
import { CVButton } from './primitives'

export default function FinalCTA() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-20 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="liquid-glass relative overflow-hidden rounded-3xl px-8 py-16 md:py-24 text-center"
      >
        {/* Radial glow */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{ background: 'radial-gradient(600px circle at 50% 0%, rgba(255,255,255,0.15), transparent 70%)' }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-white/50 uppercase tracking-widest">Available for opportunities</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.02]">
            Let's build something<br />extraordinary.
          </h2>
          <p className="mt-6 text-white/60 max-w-md mx-auto text-sm leading-[1.6]">
            Looking for a Data Analyst or BI Developer who ships production dashboards and
            owns the full stack — from messy raw data to executive-grade insights?
            Let's talk.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <CVButton label="Download CV" />
            <a
              href="mailto:azharabid21@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 text-white text-sm font-medium px-5 py-3 hover:bg-white/5 transition-colors"
            >
              Email me
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 text-xs text-white/30">
            <a href="mailto:azharabid21@gmail.com" className="hover:text-white/60 transition-colors">
              azharabid21@gmail.com
            </a>
            <a href="https://linkedin.com/in/azhar-amirul-abid" target="_blank" rel="noreferrer" className="hover:text-white/60 transition-colors">
              LinkedIn
            </a>
            <a href="https://azhar211102.github.io/myportofolio" target="_blank" rel="noreferrer" className="hover:text-white/60 transition-colors">
              Portfolio
            </a>
            <span>+62 812-9787-9405</span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
