import { motion } from 'motion/react'
import { SectionEyebrow } from './primitives'

const skillGroups = [
  {
    title: 'BI & Visualization',
    color: '#00d2ff',
    items: ['Power BI', 'Power Query M', 'DAX', 'Deneb Vega-Lite', 'Semantic Modeling', 'Star Schema', 'RLS', 'Looker Studio'],
  },
  {
    title: 'Data Engineering',
    color: '#A4F4FD',
    items: ['SQL', 'Python (pandas, NumPy)', 'ETL Pipeline Design', 'Data Modeling', 'Multi-source Integration', 'Schema Design'],
  },
  {
    title: 'Analytics & ML',
    color: '#7c86ff',
    items: ['Statistical Analysis', 'Predictive Modeling', 'NLP', 'CNN · BiLSTM · LSTM', 'Feature Engineering', 'Word2Vec', 'PSO'],
  },
  {
    title: 'Tools & Workflow',
    color: '#f59e0b',
    items: ['Git / GitLab', 'Agile / Jira', 'RESTful APIs', 'JavaScript / TypeScript', 'Microsoft Fabric', 'Excel / Office Scripts'],
  },
]

const chips = ['Power Query M', 'DAX measures', 'Star schema', 'Deneb Vega-Lite', 'Python pandas', 'SQL optimization']

export default function SkillsSection() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-20 md:py-28 border-t border-white/10">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionEyebrow label="Skills" tag="Technical Stack" />
          <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02]">
            End-to-end data<br />engineering to insight.
          </h2>
          <p className="mt-6 text-white/60 text-base leading-[1.6] max-w-md">
            From raw multi-sheet CSV ingestion through 3-layer Power Query pipelines to
            30+ DAX measures and custom Deneb visuals — I own the full stack. The dashboard
            your exec sees on Monday started with messy data I cleaned on Friday.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {chips.map(chip => (
              <span key={chip} className="text-xs text-white/70 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">
                {chip}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right — skill cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * i, duration: 0.5 }}
              className="liquid-glass rounded-2xl p-4"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full" style={{ background: group.color }} />
                <span className="text-xs font-semibold text-white/80">{group.title}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map(item => (
                  <span key={item} className="text-[11px] text-white/50 px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.07]">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
