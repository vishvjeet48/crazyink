import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ChevronDown } from "lucide-react"
import { InkSpreadBackground } from "@/components/backgrounds/InkSpreadBackground"

const HERO_IMAGE =
  "https://i.pinimg.com/736x/f8/18/e2/f818e2c555f9004a1de3d4cdfd87bb98.jpg"

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.3])
  const imageOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={ref}
      id="home"
      className="relative h-screen min-h-[700px] overflow-hidden"
    >
      <InkSpreadBackground variant="hero" intensity="heavy" />

      <motion.div
        className="absolute inset-0"
        style={{ scale: imageScale, opacity: imageOpacity }}
      >
        <img
          src={HERO_IMAGE}
          alt="Masterpiece sleeve tattoo artwork"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
      </motion.div>

      <motion.div
        className="relative z-10 h-full flex flex-col items-center justify-end pb-24 md:pb-32 px-6"
        style={{ y: textY, opacity: textOpacity }}
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.8em" }}
          animate={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="font-display text-gold/60 text-xs md:text-sm uppercase mb-8 tracking-[0.5em]"
        >
          Crazy Ink · Pune
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-drama text-[clamp(3.5rem,12vw,10rem)] leading-[0.85] text-center text-foreground tracking-wider"
        >
          INK IS
          <br />
          <span className="text-gradient-gold">IMMORTAL</span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent mt-10 mb-6"
        />
      </motion.div>

      <motion.a
        href="#journey"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-muted-foreground hover:text-gold transition-colors group"
        aria-label="Begin the journey"
      >
        <span className="font-display text-[10px] tracking-[0.4em] uppercase opacity-60 group-hover:opacity-100 transition-opacity">
          Enter the Sleeve
        </span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2.5, repeat: Infinity }}>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.a>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
    </section>
  )
}
