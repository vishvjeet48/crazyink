import { motion } from "framer-motion"
import { useInView } from "@/hooks/useInView"

interface MotifProps {
  className?: string
  animate?: boolean
}

function useDrawAnimation(animate: boolean, isInView: boolean) {
  return animate && isInView
    ? { strokeDashoffset: 0 }
    : undefined
}

export function DragonMotif({ className = "", animate = true }: MotifProps) {
  const { ref, isInView } = useInView<SVGSVGElement>(0.2)
  const draw = useDrawAnimation(animate, isInView)

  return (
    <svg ref={ref} viewBox="0 0 400 500" className={className} fill="none" aria-hidden="true">
      <motion.path
        d="M200 480 C120 420 60 340 80 260 C100 180 160 120 200 80 C240 120 300 180 320 260 C340 340 280 420 200 480"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="1200"
        initial={{ strokeDashoffset: 1200 }}
        animate={draw}
        transition={{ duration: 3, ease: "easeInOut" }}
        className="text-gold/40"
      />
      <motion.path
        d="M200 80 C180 40 140 20 100 40 C60 60 40 100 60 140 C80 180 120 200 160 180 C200 160 220 120 200 80"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="600"
        initial={{ strokeDashoffset: 600 }}
        animate={draw}
        transition={{ duration: 2.5, delay: 0.3, ease: "easeInOut" }}
        className="text-gold/60"
      />
      <motion.path
        d="M100 40 C60 20 20 40 30 80 C40 120 80 140 120 120"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="300"
        initial={{ strokeDashoffset: 300 }}
        animate={draw}
        transition={{ duration: 2, delay: 0.6 }}
        className="text-gold/50"
      />
      <motion.circle
        cx="85" cy="55" r="4"
        fill="currentColor"
        className="text-gold"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ delay: 1.5, duration: 0.5 }}
      />
      <motion.path
        d="M160 180 C200 220 240 280 220 340 C200 400 140 440 100 420"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="500"
        initial={{ strokeDashoffset: 500 }}
        animate={draw}
        transition={{ duration: 2.5, delay: 0.8 }}
        className="text-gold/30"
      />
      {/* Scales */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.ellipse
          key={i}
          cx={180 + (i % 4) * 15}
          cy={200 + Math.floor(i / 4) * 30}
          rx="8" ry="5"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-gold/25"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 + i * 0.1 }}
        />
      ))}
    </svg>
  )
}

export function WaveMotif({ className = "", animate = true }: MotifProps) {
  const { ref, isInView } = useInView<SVGSVGElement>(0.2)
  const draw = useDrawAnimation(animate, isInView)

  return (
    <svg ref={ref} viewBox="0 0 600 300" className={className} fill="none" aria-hidden="true">
      {[0, 40, 80].map((offset, i) => (
        <motion.path
          key={i}
          d={`M0 ${150 + offset} Q150 ${100 + offset} 300 ${150 + offset} T600 ${150 + offset}`}
          stroke="currentColor"
          strokeWidth={2 - i * 0.3}
          strokeDasharray="800"
          initial={{ strokeDashoffset: 800 }}
          animate={draw}
          transition={{ duration: 2.5, delay: i * 0.4 }}
          className={i === 0 ? "text-gold/50" : i === 1 ? "text-gold/35" : "text-gold/20"}
        />
      ))}
      <motion.path
        d="M50 200 C100 180 150 220 200 200 C250 180 300 220 350 200 C400 180 450 220 500 200"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="600"
        initial={{ strokeDashoffset: 600 }}
        animate={draw}
        transition={{ duration: 3, delay: 0.5 }}
        className="text-gold/25"
      />
    </svg>
  )
}

export function KoiMotif({ className = "", animate = true }: MotifProps) {
  const { ref, isInView } = useInView<SVGSVGElement>(0.2)
  const draw = useDrawAnimation(animate, isInView)

  return (
    <svg ref={ref} viewBox="0 0 400 250" className={className} fill="none" aria-hidden="true">
      <motion.path
        d="M50 125 C80 80 150 60 220 90 C290 120 340 100 360 125 C340 150 290 170 220 160 C150 150 80 170 50 125"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="700"
        initial={{ strokeDashoffset: 700 }}
        animate={draw}
        transition={{ duration: 2.5 }}
        className="text-gold/50"
      />
      <motion.path
        d="M360 125 C370 115 385 120 390 125 C385 130 370 135 360 125"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="100"
        initial={{ strokeDashoffset: 100 }}
        animate={draw}
        transition={{ duration: 1, delay: 1 }}
        className="text-gold/40"
      />
      <motion.circle
        cx="300" cy="115" r="5"
        fill="currentColor"
        className="text-gold"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ delay: 1.5 }}
      />
      <motion.path
        d="M120 110 C130 100 140 105 135 115"
        stroke="currentColor"
        strokeWidth="1"
        className="text-gold/30"
        initial={{ pathLength: 0 }}
        animate={isInView ? { pathLength: 1 } : {}}
        transition={{ delay: 1.2, duration: 0.8 }}
      />
    </svg>
  )
}

export function SkullRoseMotif({ className = "", animate = true }: MotifProps) {
  const { ref, isInView } = useInView<SVGSVGElement>(0.2)
  const draw = useDrawAnimation(animate, isInView)

  return (
    <svg ref={ref} viewBox="0 0 300 400" className={className} fill="none" aria-hidden="true">
      <motion.ellipse
        cx="150" cy="140" rx="70" ry="80"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="500"
        initial={{ strokeDashoffset: 500 }}
        animate={draw}
        transition={{ duration: 2.5 }}
        className="text-gold/40"
      />
      <motion.circle cx="120" cy="130" r="15" stroke="currentColor" strokeWidth="1.5" className="text-gold/50"
        initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}} transition={{ delay: 0.5 }} />
      <motion.circle cx="180" cy="130" r="15" stroke="currentColor" strokeWidth="1.5" className="text-gold/50"
        initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}} transition={{ delay: 0.7 }} />
      <motion.path
        d="M150 160 C130 180 110 200 120 230 C130 260 150 270 150 270 C150 270 170 260 180 230 C190 200 170 180 150 160"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="400"
        initial={{ strokeDashoffset: 400 }}
        animate={draw}
        transition={{ duration: 2, delay: 0.8 }}
        className="text-gold/35"
      />
      <motion.path
        d="M150 280 C140 320 130 360 150 390 C170 360 160 320 150 280"
        stroke="currentColor"
        strokeWidth="1"
        className="text-gold/30"
        initial={{ pathLength: 0 }}
        animate={isInView ? { pathLength: 1 } : {}}
        transition={{ delay: 1.2, duration: 1.5 }}
      />
      <motion.path
        d="M200 300 C230 280 260 290 270 320 C280 350 260 380 230 370"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="300"
        initial={{ strokeDashoffset: 300 }}
        animate={draw}
        transition={{ duration: 2, delay: 1 }}
        className="text-gold/45"
      />
      <motion.circle cx="250" cy="310" r="20" stroke="currentColor" strokeWidth="1" className="text-gold/30"
        initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 1.8 }} />
    </svg>
  )
}

export function SnakeMotif({ className = "", animate = true }: MotifProps) {
  const { ref, isInView } = useInView<SVGSVGElement>(0.2)
  const draw = useDrawAnimation(animate, isInView)

  return (
    <svg ref={ref} viewBox="0 0 200 500" className={className} fill="none" aria-hidden="true">
      <motion.path
        d="M100 480 C60 420 140 380 80 320 C20 260 160 220 60 160 C-40 100 140 60 100 20 C60 -20 120 40 100 80"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="1000"
        initial={{ strokeDashoffset: 1000 }}
        animate={draw}
        transition={{ duration: 3.5 }}
        className="text-gold/45"
      />
      <motion.circle
        cx="100" cy="30" r="8"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-gold/60"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ delay: 2 }}
      />
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.line
          key={i}
          x1={90 + (i % 2) * 20}
          y1={60 + i * 35}
          x2={110 - (i % 2) * 20}
          y2={75 + i * 35}
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-gold/20"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 + i * 0.08 }}
        />
      ))}
    </svg>
  )
}

export function MandalaMotif({ className = "", animate = true }: MotifProps) {
  const { ref, isInView } = useInView<SVGSVGElement>(0.2)
  const draw = useDrawAnimation(animate, isInView)

  return (
    <svg ref={ref} viewBox="0 0 400 400" className={className} fill="none" aria-hidden="true">
      {[160, 130, 100, 70, 40].map((r, i) => (
        <motion.circle
          key={r}
          cx="200" cy="200" r={r}
          stroke="currentColor"
          strokeWidth={1.5 - i * 0.2}
          strokeDasharray={r * 6}
          initial={{ strokeDashoffset: r * 6 }}
          animate={draw}
          transition={{ duration: 2, delay: i * 0.3 }}
          className={i % 2 === 0 ? "text-gold/40" : "text-gold/25"}
        />
      ))}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180
        const x2 = 200 + 160 * Math.cos(angle)
        const y2 = 200 + 160 * Math.sin(angle)
        return (
          <motion.line
            key={i}
            x1="200" y1="200" x2={x2} y2={y2}
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-gold/20"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ delay: 1 + i * 0.05, duration: 0.5 }}
          />
        )
      })}
      <motion.circle
        cx="200" cy="200" r="15"
        stroke="currentColor"
        strokeWidth="2"
        className="text-gold/60"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ delay: 2, type: "spring" }}
      />
    </svg>
  )
}

export function GeometryMotif({ className = "", animate = true }: MotifProps) {
  const { ref, isInView } = useInView<SVGSVGElement>(0.2)
  const draw = useDrawAnimation(animate, isInView)

  return (
    <svg ref={ref} viewBox="0 0 400 400" className={className} fill="none" aria-hidden="true">
      <motion.polygon
        points="200,30 370,130 370,270 200,370 30,270 30,130"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="1200"
        initial={{ strokeDashoffset: 1200 }}
        animate={draw}
        transition={{ duration: 3 }}
        className="text-gold/40"
      />
      <motion.polygon
        points="200,80 320,150 320,250 200,320 80,250 80,150"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="900"
        initial={{ strokeDashoffset: 900 }}
        animate={draw}
        transition={{ duration: 2.5, delay: 0.4 }}
        className="text-gold/30"
      />
      <motion.circle
        cx="200" cy="200" r="60"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="400"
        initial={{ strokeDashoffset: 400 }}
        animate={draw}
        transition={{ duration: 2, delay: 0.8 }}
        className="text-gold/35"
      />
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i * 60 * Math.PI) / 180
        const x = 200 + 60 * Math.cos(angle)
        const y = 200 + 60 * Math.sin(angle)
        return (
          <motion.circle
            key={i}
            cx={x} cy={y} r="4"
            fill="currentColor"
            className="text-gold/50"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 1.5 + i * 0.1 }}
          />
        )
      })}
    </svg>
  )
}

export function SleeveConnector({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full flex justify-center ${className}`} aria-hidden="true">
      <div className="w-px h-32 md:h-48 bg-gradient-to-b from-transparent via-gold/40 to-transparent relative">
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-gold/60"
          animate={{ y: [0, 120, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  )
}
