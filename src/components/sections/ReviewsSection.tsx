import { motion } from "framer-motion"
import { InkSpreadBackground } from "@/components/backgrounds/InkSpreadBackground"
import { REVIEWS } from "@/data/siteData"
import { useInView } from "@/hooks/useInView"

function MetallicPlate({
  review,
  index,
}: {
  review: (typeof REVIEWS)[number]
  index: number
}) {
  const { ref, isInView } = useInView(0.2)
  const rotations = [-2, 1.5, -1, 2.5, -1.5, 1]

  return (
    <motion.div
      ref={ref}
      className="relative flex-shrink-0 w-[340px] md:w-[400px]"
      style={{ rotate: rotations[index % rotations.length] }}
      initial={{ opacity: 0, y: 80, rotateX: 15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03, rotate: 0, zIndex: 10 }}
    >
      <div className="metallic-plate rounded-sm p-8 md:p-10 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-black/20 pointer-events-none" />
        <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-gold/20" />
        <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-gold/20" />
        <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-gold/20" />
        <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-gold/20" />

        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-full overflow-hidden border border-gold/30 grayscale group-hover:grayscale-0 transition-all duration-700">
            <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <h4 className="font-display text-foreground text-lg tracking-wide">{review.name}</h4>
            <div className="flex gap-1 mt-1">
              {Array.from({ length: review.rating }).map((_, i) => (
                <span key={i} className="text-gold text-xs">&#9733;</span>
              ))}
            </div>
          </div>
        </div>

        <p className="engraved-text text-base md:text-lg leading-relaxed italic font-light">
          &ldquo;{review.text}&rdquo;
        </p>

        <div className="mt-6 pt-4 border-t border-white/5">
          <span className="font-drama text-gold/40 text-xs tracking-[0.3em] uppercase">
            Engraved in Trust
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export function ReviewsSection() {
  const { ref, isInView } = useInView(0.1)
  const duplicated = [...REVIEWS, ...REVIEWS]

  return (
    <section id="reviews" className="relative py-32 md:py-40 overflow-hidden">
      <InkSpreadBackground variant="dark" intensity="medium" />

      <div ref={ref} className="relative z-10 text-center mb-20 px-6">
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="font-drama text-gold/60 text-sm tracking-[0.5em] uppercase block mb-6"
        >
          Voices in Metal
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="font-drama text-5xl md:text-7xl text-foreground tracking-wider"
        >
          ENGRAVED
          <span className="text-gradient-gold"> TESTIMONIES</span>
        </motion.h2>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-8 md:gap-12 py-8 px-4"
          animate={{ x: [0, -((340 + 32) * REVIEWS.length)] }}
          transition={{
            x: {
              duration: 50,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        >
          {duplicated.map((review, i) => (
            <MetallicPlate key={`${review.name}-${i}`} review={review} index={i % REVIEWS.length} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
