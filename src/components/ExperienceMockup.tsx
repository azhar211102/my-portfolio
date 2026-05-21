import { motion } from 'motion/react'
import { useState } from 'react'
import { Reply, Forward, Archive, Trash2, MoreHorizontal, Sparkles, Paperclip } from 'lucide-react'

const experiences = [
  {
    id: 1,
    org: 'PT Merak Chemicals Indonesia',
    role: 'Data Process & BI Analyst Intern',
    time: 'Dec 2025 — Present',
    preview: 'Delivered 3 production Power BI dashboards monitoring 600+ global PTA producers...',
    unread: true,
    active: true,
    tag: 'BI & Analytics',
    avatar: 'MC',
    avatarGrad: 'from-[#00d2ff] to-[#0B2551]',
    summary: 'Delivered 3 production dashboards, 30+ DAX measures, 14 Deneb Vega-Lite visuals, and a 3-layer Power Query pipeline (Staging → Function → Fact) that auto-detects new monthly sheets.',
    bullets: [
      'Delivered 3 Power BI dashboards monitoring 600+ PTA producers, 300+ PX producers, and Indonesia\'s 2023–2025 petrochemical trade flows.',
      'Engineered an EXIM Trade Analytics platform with a disconnected MetricSelector + SWITCH DAX pattern for instant USD ⇄ KG toggling.',
      'Architected a Daily Market Watchlist for 6 commodities using a 3-layer Power Query pipeline that auto-detects new monthly sheets.',
      'Built 30+ DAX measures and 14 custom Deneb Vega-Lite visuals on a star-schema semantic model.',
      'Established the department\'s BI development standard — Power Query M templates, shared DAX library, unified theme JSON.',
    ],
    attachment: 'bi-portfolio-mcci.pdf',
  },
  {
    id: 2,
    org: 'PT Motio Labs',
    role: 'Data Science Intern — NLP & Deep Learning',
    time: 'Nov 2024 — Jan 2025',
    preview: 'Trained an LSTM fake-news classifier on 50,000+ articles achieving 85%+ accuracy...',
    unread: true,
    active: false,
    tag: 'Data Science',
    avatar: 'ML',
    avatarGrad: 'from-purple-500 to-indigo-600',
    summary: 'Trained LSTM model on 50k+ articles with 85%+ accuracy. Shipped a GUI verification tool for non-technical users. Owned full ML workflow from ingestion to evaluation.',
    bullets: [
      'Trained an LSTM fake-news classifier on 50,000+ news articles achieving 85%+ accuracy through targeted preprocessing and feature engineering.',
      'Shipped a GUI verification tool that lets non-technical users check article credibility in real time.',
      'Owned the full ML workflow from data ingestion through model evaluation in an Agile team.',
    ],
    attachment: 'nlp-project-motio.pdf',
  },
  {
    id: 3,
    org: 'PT Jembo Cable Company',
    role: 'IT Intern — Production Analytics',
    time: 'Jul 2024 — Aug 2024',
    preview: 'Analyzed 100,000+ rows of production data to surface throughput bottlenecks...',
    unread: false,
    active: false,
    tag: 'Production Analytics',
    avatar: 'JC',
    avatarGrad: 'from-amber-500 to-orange-600',
    summary: 'Analyzed 100k+ rows of production data. Built interactive Looker Studio dashboard that lifted reporting efficiency ~40%. Replaced manual paper-based data collection — cut paperwork ~60%.',
    bullets: [
      'Analyzed 100,000+ rows of production data to surface throughput bottlenecks and process inefficiencies.',
      'Built an interactive Looker Studio dashboard that lifted reporting efficiency by ~40%.',
      'Replaced manual paper-based data collection with a Google Forms pipeline — cut paperwork ~60%, lifted data accuracy ~30%.',
    ],
    attachment: 'production-analytics-jembo.pdf',
  },
  {
    id: 4,
    org: 'Kimia Farma × Rakamin Academy',
    role: 'Big Data Analytics Virtual Intern',
    time: 'Jun 2024',
    preview: 'Cleaned and modeled 1M+ healthcare records using Python and SQL...',
    unread: false,
    active: false,
    tag: 'Big Data',
    avatar: 'KF',
    avatarGrad: 'from-emerald-500 to-teal-600',
    summary: 'Cleaned and modeled 1M+ healthcare records with Python and SQL — reduced inconsistencies ~95%. Built ETL workflows and predictive models that increased processing efficiency ~40%.',
    bullets: [
      'Cleaned and modeled 1M+ healthcare records using Python and SQL, reducing inconsistencies by ~95%.',
      'Built ETL workflows and predictive models that increased processing efficiency by ~40% vs. the legacy pipeline.',
      'Designed Looker Studio dashboards improving stakeholder comprehension by ~30%.',
    ],
    attachment: 'healthcare-analytics-kimiafarma.pdf',
  },
]

export default function ExperienceMockup() {
  const [selected, setSelected] = useState(experiences[0])

  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          <span className="text-xs text-white/60 uppercase tracking-widest">Experience</span>
          <span className="px-2 py-0.5 rounded-full border border-white/10 text-white/50 text-xs">4 roles</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02]">
          Where I've shipped<br />real work.
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0e1014]/90 backdrop-blur-2xl"
      >
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/20">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="text-xs text-white/50">Azhar — Work Experience</span>
          <div className="w-16" />
        </div>

        <div className="grid grid-cols-12 h-[580px]">
          {/* Message list */}
          <div className="col-span-12 md:col-span-5 border-r border-white/10 flex flex-col overflow-hidden">
            <div className="px-4 py-3 border-b border-white/10 bg-black/10">
              <span className="text-xs text-white/40 uppercase tracking-wider">All Experiences</span>
            </div>
            <div className="overflow-y-auto flex-1">
              {experiences.map(exp => (
                <button
                  key={exp.id}
                  onClick={() => setSelected(exp)}
                  className={`w-full text-left px-4 py-3.5 border-b border-white/5 transition-colors ${
                    selected.id === exp.id ? 'bg-white/10' : 'hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${exp.avatarGrad} flex items-center justify-center text-xs font-bold flex-shrink-0`}>
                      {exp.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className={`text-sm font-semibold truncate ${selected.id === exp.id || exp.unread ? 'text-white' : 'text-white/70'}`}>
                          {exp.org}
                        </span>
                        <span className="text-xs text-white/40 ml-2 flex-shrink-0">{exp.time.split('—')[0].trim()}</span>
                      </div>
                      <div className="text-xs text-white/60 mb-1 truncate">{exp.role}</div>
                      <div className="text-xs text-white/40 truncate leading-tight">{exp.preview}</div>
                    </div>
                    {exp.unread && <span className="w-2 h-2 rounded-full bg-brand flex-shrink-0 mt-1" />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Reader */}
          <div className="hidden md:flex col-span-7 flex-col overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-black/10">
              <div className="flex items-center gap-1">
                {[Reply, Forward, Archive, Trash2].map((Icon, i) => (
                  <button key={i} className="w-7 h-7 rounded-md hover:bg-white/5 flex items-center justify-center transition-colors">
                    <Icon className="w-3.5 h-3.5 text-white/50" />
                  </button>
                ))}
              </div>
              <button className="w-7 h-7 rounded-md hover:bg-white/5 flex items-center justify-center transition-colors">
                <MoreHorizontal className="w-3.5 h-3.5 text-white/50" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5">
              <div className="mb-4">
                <h3 className="text-base font-semibold text-white mb-3">{selected.role}</h3>
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${selected.avatarGrad} flex items-center justify-center text-xs font-bold`}>
                    {selected.avatar}
                  </div>
                  <div>
                    <span className="text-sm text-white/80">{selected.org}</span>
                    <span className="text-xs text-white/40 ml-2">· {selected.time}</span>
                  </div>
                  <span className="ml-auto px-2 py-0.5 rounded-full border border-white/10 text-white/50 text-xs">{selected.tag}</span>
                </div>
              </div>

              {/* AI Summary card */}
              <div className="liquid-glass rounded-xl p-3.5 mb-4 border border-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-3.5 h-3.5" style={{ color: '#A4F4FD' }} />
                  <span className="text-xs font-semibold text-white/70">Summary</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">{selected.summary}</p>
              </div>

              {/* Bullets */}
              <ul className="space-y-2.5 mb-5">
                {selected.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-white/70 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/30 mt-2 flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>

              {/* Attachment */}
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 bg-white/[0.03] text-xs text-white/50">
                <Paperclip className="w-3 h-3" />
                {selected.attachment}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
