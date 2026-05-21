import { motion } from 'motion/react'
import { ArrowUpRight, BarChart3, TrendingUp, Globe, FileText, AlertTriangle, Brain } from 'lucide-react'
import { SectionEyebrow } from './primitives'

const projects = [
  {
    icon: <Globe className="w-5 h-5" />,
    color: '#00d2ff',
    title: 'PTA & PX Global Capacity Dashboard',
    desc: 'Monitors 600+ PTA and 300+ PX plants worldwide. Operation-rate logic adjusts capacity for offline days, surfacing underperforming sites at a glance.',
    tags: ['Power BI', 'DAX', 'Star Schema', 'Deneb'],
    type: 'BI Dashboard',
  },
  {
    icon: <TrendingUp className="w-5 h-5" />,
    color: '#A4F4FD',
    title: 'EXIM Trade Analytics Dashboard',
    desc: "Tracks Indonesia's 2023–2025 cross-border petrochemical trade across PET Bottle, PTA, Paraxylene, and Acetic Acid. MetricSelector + SWITCH DAX enables one-click USD ⇄ KG toggle.",
    tags: ['Power BI', 'SWITCH DAX', 'Power Query', 'Customs Data'],
    type: 'Trade Analytics',
  },
  {
    icon: <BarChart3 className="w-5 h-5" />,
    color: '#7c86ff',
    title: 'Daily Market Pricing Dashboard',
    desc: 'Auto-detecting Power Query pipeline (Staging → Function → Fact) for 6 commodities. Deneb watchlist KPI cards with sparklines, LASTDATE-based daily price logic, and dense_rank tie-breaking.',
    tags: ['Power Query M', 'Deneb Vega-Lite', 'LASTDATE', 'Commodities'],
    type: 'Market Intelligence',
  },
  {
    icon: <FileText className="w-5 h-5" />,
    color: '#f59e0b',
    title: 'Agreement Monitoring Dashboard',
    desc: 'Power BI tracker for contract lifecycle, expiry windows, and counterparty exposure. Custom Deneb status visuals surface upcoming renewals and at-risk agreements to commercial leadership.',
    tags: ['Power BI', 'Contract Analytics', 'Deneb', 'Star Schema'],
    type: 'Commercial Intelligence',
  },
  {
    icon: <AlertTriangle className="w-5 h-5" />,
    color: '#ef4444',
    title: 'Findings & Risk Monitoring Dashboard',
    desc: 'Diagnosed and rebuilt a 266-row operational findings model across 3 teams and 6 plants. Resolved orphaned measures, broken time-intelligence, and 11 hidden LocalDateTables.',
    tags: ['Power BI', 'Debugging', 'Time Intelligence', 'DAX'],
    type: 'Risk Analytics',
  },
  {
    icon: <Brain className="w-5 h-5" />,
    color: '#a855f7',
    title: 'Depression Detection — ICoDSA 2025',
    desc: 'Hybrid CNN-BiLSTM with Word2Vec Feature Expansion and Particle Swarm Optimization for depression detection in social-media text. Presented at ICoDSA 2025.',
    tags: ['CNN', 'BiLSTM', 'Word2Vec', 'PSO', 'NLP'],
    type: 'Research Publication',
  },
]

export default function ProjectsSection() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-20 md:py-28 border-t border-white/10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <SectionEyebrow label="Projects" tag="Selected Work" />
        <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02]">
          Dashboards that<br />drive decisions.
        </h2>
        <p className="mt-4 text-white/60 max-w-lg leading-[1.6]">
          Every project below is production — shipped, used, and relied upon by marketing,
          procurement, and commercial teams.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.5 }}
            className="liquid-glass rounded-2xl p-5 group cursor-pointer flex flex-col"
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: `${p.color}18`, color: p.color }}
              >
                {p.icon}
              </div>
              <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-colors" />
            </div>
            <div className="mb-1">
              <span className="text-[10px] uppercase tracking-widest text-white/40">{p.type}</span>
            </div>
            <h3 className="text-sm font-semibold text-white leading-tight mb-2">{p.title}</h3>
            <p className="text-xs text-white/50 leading-relaxed flex-1 mb-4">{p.desc}</p>
            <div className="flex flex-wrap gap-1.5">
              {p.tags.map(tag => (
                <span
                  key={tag}
                  className="text-[10px] px-2 py-0.5 rounded-full border border-white/10 text-white/40"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
