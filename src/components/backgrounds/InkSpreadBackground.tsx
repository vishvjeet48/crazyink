import { motion } from "framer-motion"

interface InkSpreadBackgroundProps {
  variant?: "hero" | "chapter" | "dark" | "accent"
  intensity?: "subtle" | "medium" | "heavy"
}

export function InkSpreadBackground({
  variant = "chapter",
  intensity = "medium",
}: InkSpreadBackgroundProps) {
  const opacityMap = { subtle: 0.15, medium: 0.3, heavy: 0.5 }
  const baseOpacity = opacityMap[intensity]

  const colors =
    variant === "accent"
      ? ["rgba(139,41,66,0.4)", "rgba(201,169,98,0.2)", "rgba(26,26,30,0.8)"]
      : variant === "hero"
        ? ["rgba(201,169,98,0.15)", "rgba(107,28,46,0.2)", "rgba(10,10,11,0.9)"]
        : ["rgba(26,26,30,0.6)", "rgba(201,169,98,0.08)", "rgba(10,10,11,0.95)"]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-background" />

      <motion.div
        className="absolute -top-1/4 -left-1/4 w-[80vw] h-[80vw] rounded-full ink-spread"
        style={{
          background: `radial-gradient(circle, ${colors[0]} 0%, transparent 70%)`,
          opacity: baseOpacity,
        }}
        animate={{ scale: [1, 1.2, 1], rotate: [0, 15, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute -bottom-1/3 -right-1/4 w-[70vw] h-[70vw] rounded-full ink-pulse"
        style={{
          background: `radial-gradient(circle, ${colors[1]} 0%, transparent 65%)`,
          opacity: baseOpacity * 0.8,
        }}
      />

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full"
        style={{
          background: `radial-gradient(ellipse at center, transparent 30%, ${colors[2]} 100%)`,
        }}
      />

      {/* Ink drip particles */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-gold/30"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, 40, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 2, 1],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.8,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Subtle grain texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}
