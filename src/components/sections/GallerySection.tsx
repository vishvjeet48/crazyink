import { useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { InkSpreadBackground } from "@/components/backgrounds/InkSpreadBackground"
import { GALLERY_ITEMS } from "@/data/siteData"
import { useInView } from "@/hooks/useInView"

const PORTFOLIO_POSITIONS = [
  { top: "8%", left: "5%", width: "28%", rotate: -4, z: 3 },
  { top: "15%", left: "38%", width: "32%", rotate: 2, z: 5 },
  { top: "5%", left: "72%", width: "24%", rotate: -2, z: 2 },
  { top: "35%", left: "2%", width: "30%", rotate: 3, z: 4 },
  { top: "40%", left: "55%", width: "26%", rotate: -5, z: 3 },
  { top: "32%", left: "78%", width: "20%", rotate: 4, z: 2 },
  { top: "62%", left: "8%", width: "35%", rotate: -3, z: 5 },
  { top: "68%", left: "48%", width: "28%", rotate: 2, z: 4 },
  { top: "58%", left: "72%", width: "24%", rotate: -4, z: 3 },
  { top: "85%", left: "15%", width: "30%", rotate: 3, z: 2 },
  { top: "88%", left: "52%", width: "32%", rotate: -2, z: 4 },
  { top: "82%", left: "78%", width: "20%", rotate: 5, z: 3 },
]

function PortfolioPiece({
  item,
  position,
  index,
  onOpen,
}: {
  item: (typeof GALLERY_ITEMS)[number]
  position: (typeof PORTFOLIO_POSITIONS)[number]
  index: number
  onOpen: () => void
}) {
  const { ref, isInView } = useInView(0.1)

  return (
    <motion.div
      ref={ref}
      className="absolute cursor-pointer group"
      style={{
        top: position.top,
        left: position.left,
        width: position.width,
        zIndex: position.z,
        rotate: position.rotate,
      }}
      initial={{ opacity: 0, scale: 0.7, y: 60 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }}
      onClick={onOpen}
    >
      <div className="relative overflow-hidden glow-ink">
        <img
          src={item.image}
          alt={item.title}
          className="w-full aspect-[3/4] object-cover transition-all duration-700 group-hover:brightness-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
          <p className="font-display text-sm text-gold tracking-wider">{item.category}</p>
          <h3 className="font-drama text-lg text-foreground tracking-wide">{item.title}</h3>
        </div>
        <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/30 transition-colors duration-500" />
      </div>
    </motion.div>
  )
}

export function GallerySection() {
  const [lightboxItem, setLightboxItem] = useState<(typeof GALLERY_ITEMS)[number] | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const { ref: headingRef, isInView } = useInView(0.3)

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative min-h-[200vh] overflow-hidden py-32"
    >
      <InkSpreadBackground variant="chapter" intensity="subtle" />

      <motion.div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ y: bgY }}
      >
        <img
          src="https://i.pinimg.com/736x/f8/18/e2/f818e2c555f9004a1de3d4cdfd87bb98.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div ref={headingRef} className="relative z-10 text-center mb-16 md:mb-24 px-6">
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="font-drama text-gold/60 text-sm tracking-[0.5em] uppercase block mb-6"
        >
          The Masterpiece Revealed
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="font-drama text-5xl md:text-7xl lg:text-8xl text-foreground tracking-wider"
        >
          WORKS EMERGE
          <br />
          <span className="text-gradient-gold">FROM THE INK</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-8 text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-light italic"
        >
          Each piece grows from the living sleeve — not displayed, but discovered.
        </motion.p>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="relative w-full" style={{ height: "140vh", minHeight: "900px" }}>
          {GALLERY_ITEMS.map((item, i) => (
            <PortfolioPiece
              key={item.id}
              item={item}
              position={PORTFOLIO_POSITIONS[i % PORTFOLIO_POSITIONS.length]}
              index={i}
              onOpen={() => setLightboxItem(item)}
            />
          ))}
        </div>
      </div>

      <Dialog open={!!lightboxItem} onOpenChange={() => setLightboxItem(null)}>
        <DialogContent className="p-0 border-gold/20 bg-card/95 backdrop-blur-xl max-w-4xl">
          {lightboxItem && (
            <>
              <DialogTitle className="sr-only">{lightboxItem.title}</DialogTitle>
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full max-h-[80vh] object-contain"
              />
              <div className="p-6 border-t border-gold/10">
                <p className="font-display text-gold text-sm tracking-widest uppercase mb-1">
                  {lightboxItem.category}
                </p>
                <h3 className="font-drama text-2xl tracking-wide">{lightboxItem.title}</h3>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
