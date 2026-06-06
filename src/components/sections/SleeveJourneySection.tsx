import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { InkSpreadBackground } from "@/components/backgrounds/InkSpreadBackground"
import {
  DragonMotif,
  WaveMotif,
  KoiMotif,
  SkullRoseMotif,
  SnakeMotif,
  MandalaMotif,
  GeometryMotif,
  SleeveConnector,
} from "@/components/art/TattooMotifs"
import { useInView } from "@/hooks/useInView"

interface ChapterProps {
  id: string
  chapter: string
  title: string
  subtitle: string
  body: string
  motif: React.ReactNode
  motifPosition: "left" | "right" | "center" | "background"
  image?: string
  accent?: boolean
}

function JourneyChapter({
  id,
  chapter,
  title,
  subtitle,
  body,
  motif,
  motifPosition,
  image,
  accent = false,
}: ChapterProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"])
  const motifY = useTransform(scrollYProgress, [0, 1], ["5%", "-15%"])
  const textY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"])
  const { ref, isInView } = useInView(0.15)

  return (
    <section
      ref={sectionRef}
      id={id}
      className="section-chapter"
    >
      <InkSpreadBackground variant={accent ? "accent" : "chapter"} intensity="medium" />

      {image && (
        <motion.div
          className="absolute inset-0 opacity-[0.12]"
          style={{ y: imageY }}
        >
          <img
            src={image}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
        </motion.div>
      )}

      {motifPosition === "background" && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center opacity-[0.08] pointer-events-none"
          style={{ y: motifY }}
        >
          <div className="w-[80vw] max-w-2xl text-gold">{motif}</div>
        </motion.div>
      )}

      <div ref={ref} className="relative w-full max-w-7xl mx-auto px-6 lg:px-12 py-32 md:py-40">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center ${
            motifPosition === "right" ? "lg:flex-row-reverse" : ""
          }`}
        >
          {motifPosition !== "background" && motifPosition !== "center" && (
            <motion.div
              className={`lg:col-span-5 ${motifPosition === "right" ? "lg:col-start-8" : ""} perspective-1000`}
              style={{ y: motifY }}
              initial={{ opacity: 0, rotateY: motifPosition === "left" ? -15 : 15 }}
              animate={isInView ? { opacity: 1, rotateY: 0 } : {}}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <div className="relative preserve-3d">
                <div className="w-full max-w-md mx-auto text-gold drop-shadow-[0_0_30px_rgba(201,169,98,0.15)]">
                  {motif}
                </div>
              </div>
            </motion.div>
          )}

          <motion.div
            className={`${
              motifPosition === "center"
                ? "lg:col-span-12 text-center max-w-4xl mx-auto"
                : motifPosition === "background"
                  ? "lg:col-span-8 lg:col-start-3 text-center"
                  : `lg:col-span-7 ${motifPosition === "right" ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-6"}`
            }`}
            style={{ y: textY }}
            initial={{ opacity: 0, x: motifPosition === "right" ? -60 : motifPosition === "left" ? 60 : 0, y: 40 }}
            animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="font-drama text-gold/70 text-sm tracking-[0.5em] uppercase block mb-6">
              {chapter}
            </span>
            <h2 className="font-drama text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground leading-[0.9] tracking-wide mb-4">
              {title}
            </h2>
            <p className="font-display text-lg md:text-xl text-gold/80 italic mb-8 tracking-wide">
              {subtitle}
            </p>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-xl font-light">
              {body}
            </p>
          </motion.div>

          {motifPosition === "center" && (
            <motion.div
              className="lg:col-span-12 mt-12"
              style={{ y: motifY }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.4 }}
            >
              <div className="w-full max-w-lg mx-auto text-gold">{motif}</div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}

const CHAPTERS: Omit<ChapterProps, "motif">[] = [
  {
    id: "dragon",
    chapter: "Chapter I",
    title: "DRAGON",
    subtitle: "Where power meets permanence",
    body: "Ancient guardians coil through skin and time. Each scale etched with intention — the opening chapter of your living sleeve begins here, in fire and gold.",
    motifPosition: "left",
    image: "https://images.unsplash.com/photo-1723242017542-6273e0115435?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: "waves",
    chapter: "Chapter II",
    title: "WAVES",
    subtitle: "The eternal rhythm of irezumi",
    body: "Japanese waves crash across the canvas of flesh — relentless, beautiful, unbroken. They flow into what comes next, connecting every chapter of the journey.",
    motifPosition: "right",
    image: "https://i.pinimg.com/736x/ca/0a/6d/ca0a6d723e86f940e2fff021afd36918.jpg",
  },
  {
    id: "koi",
    chapter: "Chapter III",
    title: "KOI",
    subtitle: "Swimming upstream through adversity",
    body: "Symbols of perseverance and transformation. The koi ascends through ink-dark waters, carrying stories of courage beneath its shimmering scales.",
    motifPosition: "left",
    image: "https://images.unsplash.com/photo-1597852075234-fd721ac361d3?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: "skulls",
    chapter: "Chapter IV",
    title: "MEMENTO",
    subtitle: "Skulls & roses — beauty in darkness",
    body: "Life and death intertwined in delicate balance. Roses bloom from bone — a reminder that every masterpiece carries both shadow and light.",
    motifPosition: "right",
    accent: true,
    image: "https://i.pinimg.com/1200x/c8/18/fc/c818fc96b9c8247ebaf554fbd6a181a3.jpg",
  },
  {
    id: "snakes",
    chapter: "Chapter V",
    title: "SERPENT",
    subtitle: "Wisdom coiled in silence",
    body: "The serpent winds through the sleeve's narrative — a living thread connecting dragon to mandala, skull to geometry. It never breaks. It only evolves.",
    motifPosition: "left",
    image: "https://i.pinimg.com/736x/94/df/fb/94dffb9107c74c28b92272a5e540e032.jpg",
  },
  {
    id: "mandala",
    chapter: "Chapter VI",
    title: "MANDALA",
    subtitle: "Sacred symmetry of the soul",
    body: "Concentric circles of meaning radiate outward. Every line deliberate. Every point a meditation. The mandala anchors the sleeve in spiritual precision.",
    motifPosition: "center",
    image: "https://i.pinimg.com/1200x/cf/c5/86/cfc5869df24c6d701165cdb2a542951b.jpg",
  },
  {
    id: "geometry",
    chapter: "Chapter VII",
    title: "GEOMETRY",
    subtitle: "The mathematics of the divine",
    body: "Sacred geometry closes the circle — hexagons, golden ratios, cosmic order rendered in black ink. The final chapter before the masterpiece is revealed.",
    motifPosition: "background",
    image: "https://i.pinimg.com/1200x/3e/26/2b/3e262bb2674165c2741c6464c49d9950.jpg",
  },
]

const MOTIFS = [
  <DragonMotif key="dragon" className="w-full h-auto" />,
  <WaveMotif key="waves" className="w-full h-auto" />,
  <KoiMotif key="koi" className="w-full h-auto" />,
  <SkullRoseMotif key="skulls" className="w-full h-auto" />,
  <SnakeMotif key="snakes" className="w-full h-auto max-h-[500px] mx-auto" />,
  <MandalaMotif key="mandala" className="w-full h-auto max-w-md mx-auto" />,
  <GeometryMotif key="geometry" className="w-full h-auto max-w-2xl mx-auto" />,
]

export function SleeveJourneySection() {
  return (
    <div id="journey" className="relative">
      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/0 via-gold/20 to-gold/0 z-10 pointer-events-none hidden md:block" />

      {CHAPTERS.map((chapter, i) => (
        <div key={chapter.id}>
          <JourneyChapter {...chapter} motif={MOTIFS[i]} />
          {i < CHAPTERS.length - 1 && <SleeveConnector />}
        </div>
      ))}
    </div>
  )
}
