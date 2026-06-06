import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/data/siteData"
import { cn } from "@/lib/utils"
import { useScrollProgress } from "@/hooks/useParallax"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const scrollProgress = useScrollProgress()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-700",
        scrolled
          ? "bg-background/70 backdrop-blur-2xl border-b border-white/5"
          : "bg-transparent"
      )}
    >
      <div
        className="absolute bottom-0 left-0 h-px bg-gold/60 transition-all duration-300"
        style={{ width: `${scrollProgress * 100}%` }}
      />

      <nav className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#home" className="group flex items-center gap-3">
            <span className="font-drama text-2xl md:text-3xl text-foreground tracking-[0.15em] group-hover:text-gold transition-colors duration-500">
              CRAZY INK
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-xs tracking-[0.25em] uppercase text-muted-foreground hover:text-gold transition-colors duration-500 relative group"
              >
                {link.label}
                <span className="absolute -bottom-2 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-500" />
              </a>
            ))}
          </div>

          <a
            href="#booking"
            className="hidden md:inline-flex font-drama text-sm tracking-[0.2em] text-gold hover:text-gold-light transition-colors border-b border-gold/30 pb-0.5"
          >
            BOOK NOW
          </a>

          <button
            className="lg:hidden p-2 text-foreground hover:text-gold transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 top-16 bg-background/95 backdrop-blur-2xl z-40"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="font-drama text-3xl tracking-[0.2em] text-foreground hover:text-gold transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#booking"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="font-drama text-xl tracking-[0.3em] text-gold mt-8"
                onClick={() => setMobileOpen(false)}
              >
                BOOK NOW
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
