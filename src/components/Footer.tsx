import { LogoMark } from './primitives'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
        <div className="flex items-center gap-3">
          <LogoMark className="w-5 h-5" />
          <span>Azhar Amirul Abid</span>
        </div>
        <div className="flex items-center gap-6">
          <span>© 2026 · All rights reserved</span>
          <a href="mailto:azharabid21@gmail.com" className="hover:text-white/60 transition-colors">Email</a>
          <a href="https://linkedin.com/in/azhar-amirul-abid" target="_blank" rel="noreferrer" className="hover:text-white/60 transition-colors">LinkedIn</a>
          <a href="https://azhar211102.github.io/myportofolio" target="_blank" rel="noreferrer" className="hover:text-white/60 transition-colors">Portfolio</a>
        </div>
      </div>
    </footer>
  )
}
