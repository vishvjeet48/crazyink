import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { InkSpreadBackground } from "@/components/backgrounds/InkSpreadBackground"
import { ARTIST, WHATSAPP_URL } from "@/data/siteData"
import { useInView } from "@/hooks/useInView"

export function ArtistsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const bgRotate = useTransform(scrollYProgress, [0, 1], [0, 15])
  const imageY = useTransform(scrollYProgress, [0, 1], ["5%", "-10%"])
  const { ref, isInView } = useInView(0.15)

  return (
    <section ref={sectionRef} id="artists" className="relative min-h-screen flex items-center py-32 md:py-40 overflow-hidden">
      <InkSpreadBackground variant="chapter" intensity="subtle" />

      <motion.div
        className="absolute top-20 right-0 w-[50vw] h-[50vw] opacity-[0.04] pointer-events-none text-gold"
        style={{ rotate: bgRotate }}
      >
        <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
          <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="140" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="100" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </motion.div>

      <div ref={ref} className="relative z-10 w-full max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16 md:mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="font-drama text-gold/60 text-sm tracking-[0.5em] uppercase block mb-6">
            The Hand Behind the Ink
          </span>
          <h2 className="font-drama text-5xl md:text-7xl text-foreground tracking-wider">
            THE ARTIST
          </h2>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-20">
          <motion.div
            className="relative w-full md:w-1/2 perspective-1000"
            style={{ y: imageY }}
            initial={{ opacity: 0, rotateY: -20, x: -60 }}
            animate={isInView ? { opacity: 1, rotateY: 0, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative preserve-3d group max-w-md mx-auto md:max-w-none">
              <div className="absolute -inset-4 border border-gold/10 group-hover:border-gold/30 transition-colors duration-700" />
              <img
                src={ARTIST.image}
                alt={ARTIST.name}
                className="w-full aspect-[3/4] object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
          </motion.div>

          <motion.div
            className="w-full md:w-1/2 text-center md:text-left"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="font-drama text-4xl md:text-6xl lg:text-7xl text-foreground tracking-wide mb-4">
              {ARTIST.name.toUpperCase()}
            </h3>
            <p className="font-display text-gold italic text-lg md:text-xl mb-6">
              {ARTIST.specialization}
            </p>
            <p className="text-muted-foreground text-lg md:text-xl font-light leading-relaxed mb-10 max-w-lg mx-auto md:mx-0">
              {ARTIST.bio}
            </p>
            <div className="flex flex-col sm:flex-row items-center md:items-start gap-6">
              <a
                href={ARTIST.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 font-display text-sm tracking-[0.2em] uppercase text-gold hover:text-gold-light transition-colors border-b border-gold/30 pb-1"
              >
                View Portfolio &rarr;
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-drama text-lg md:text-xl text-gold/70 hover:text-gold transition-colors tracking-[0.15em]"
              >
                COMMISSION YOUR MASTERPIECE
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
