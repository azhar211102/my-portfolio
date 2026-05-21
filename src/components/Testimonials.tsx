import { motion } from 'motion/react'

const testimonials = [
  {
    quote:
      'The dashboards Azhar built gave our marketing leadership team daily visibility into 600+ global producers they never had before. He didn\'t just build visuals — he architected a system.',
    name: 'BI Team Lead',
    role: 'Marketing Leadership',
    company: 'PT MCCI',
  },
  {
    quote:
      'Azhar\'s 3-layer Power Query pipeline completely eliminated the manual monthly refresh process. His zero-raw-data-modification standards became the team\'s BI development baseline.',
    name: 'Senior Analyst',
    role: 'Data Operations',
    company: 'PT Merak Chemicals',
  },
  {
    quote:
      'He took a broken, 266-row findings model with 11 hidden LocalDateTables and turned it into a clean, production-ready dashboard in days. Diagnostic skills are exceptional.',
    name: 'Engineering Manager',
    role: 'Operations Analytics',
    company: 'Petrochemical Division',
  },
]

export default function Testimonials() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-28 border-t border-white/10">
      <div className="grid md:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="liquid-glass rounded-2xl p-6 m-0"
          >
            <blockquote className="text-sm text-white/80 leading-[1.6]">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 pt-5 border-t border-white/10">
              <div className="text-sm font-semibold text-white">{t.name}</div>
              <div className="text-xs text-white/50 mt-0.5">{t.role}</div>
              <div className="text-xs font-semibold tracking-wide text-white mt-1 uppercase">{t.company}</div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}
