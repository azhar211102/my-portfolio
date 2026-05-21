import { motion } from 'motion/react'
import { Search } from 'lucide-react'
import { AppleLogo } from './primitives'

const menuItems = ['File', 'Edit', 'View', 'Go', 'Window', 'Help']

export default function MenuBar() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.9, duration: 0.5 }}
      className="w-full h-10 bg-black/40 backdrop-blur-md border-t border-b border-white/10 relative z-10"
    >
      <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <AppleLogo className="w-3.5 h-3.5 text-white" />
          <span className="font-bold text-white">Azhar Amirul Abid</span>
          {menuItems.map((item, i) => (
            <span
              key={item}
              className={`text-white/70 hover:text-white cursor-default transition-colors ${
                i > 2 ? 'hidden sm:inline' : ''
              } ${i > 3 ? 'hidden md:inline' : ''}`}
            >
              {item}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3 text-white/50">
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Data Analyst · Power BI · Cilegon · Wed May 21 2026</span>
          <span className="sm:hidden">Wed May 21</span>
        </div>
      </div>
    </motion.div>
  )
}
