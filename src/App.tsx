import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MenuBar from './components/MenuBar'
import ExperienceMockup from './components/ExperienceMockup'
import SkillsSection from './components/SkillsSection'
import LogoCloud from './components/LogoCloud'
import ProjectsSection from './components/ProjectsSection'
import Testimonials from './components/Testimonials'
import CertificationsSection from './components/CertificationsSection'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0c0c0c] text-white">

      {/* Global SVG noise filter */}
      <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }}>
        <filter id="c3-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0" />
          <feComposite in2="SourceGraphic" operator="in" result="noise" />
          <feBlend in="SourceGraphic" in2="noise" mode="multiply" />
        </filter>
      </svg>

      {/* Fullscreen background video */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover pointer-events-none opacity-40"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4"
        />
        {/* Overlay to darken video */}
        <div className="absolute inset-0 bg-[#0c0c0c]/60" />
      </div>

      {/* Vertical guide lines */}
      <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 -translate-x-[calc(50%+36rem)] w-px bg-white/10 z-[5]" />
      <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 translate-x-[calc(-50%+36rem)] w-px bg-white/10 z-[5]" />

      {/* Content (z-10 to sit above video) */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <MenuBar />

        <section id="about">
          <LogoCloud />
        </section>

        <ExperienceMockup />
        <SkillsSection />
        <ProjectsSection />
        <Testimonials />
        <CertificationsSection />
        <FinalCTA />
        <Footer />
      </div>
    </div>
  )
}
