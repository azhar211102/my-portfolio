import { motion } from 'motion/react'

const orgs = [
  { name: 'PT MCCI', sub: 'Petrochemicals' },
  { name: 'PT Motio Labs', sub: 'Deep Learning' },
  { name: 'Jembo Cable', sub: 'Manufacturing' },
  { name: 'Kimia Farma', sub: 'Healthcare' },
  { name: 'Rakamin', sub: 'Academy' },
  { name: 'Telkom Univ.', sub: 'Informatics · GPA 3.57' },
  { name: 'ICoDSA 2025', sub: 'Published Research' },
  { name: 'Maganghub', sub: 'Ministry of Manpower RI' },
]

export default function LogoCloud() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 md:py-20 border-t border-white/10">
      <p className="text-center text-xs uppercase tracking-widest text-white/40 mb-10">
        Trusted by teams & institutions across Indonesia
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6">
        {orgs.map((org, i) => (
          <motion.div
            key={org.name}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="flex flex-col items-center text-center gap-1 group"
          >
            <span className="text-sm font-semibold tracking-tight text-white/50 group-hover:text-white transition-colors">
              {org.name}
            </span>
            <span className="text-[9px] text-white/25 leading-tight">{org.sub}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
