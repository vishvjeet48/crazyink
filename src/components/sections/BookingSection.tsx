import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { InkSpreadBackground } from "@/components/backgrounds/InkSpreadBackground"
import { TATTOO_STYLES } from "@/data/siteData"
import { useInView } from "@/hooks/useInView"

export function BookingSection() {
  const [submitted, setSubmitted] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const { ref, isInView } = useInView(0.15)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="booking" className="relative min-h-screen flex items-center py-32 overflow-hidden">
      <InkSpreadBackground variant="accent" intensity="medium" />

      <div ref={ref} className="relative z-10 w-full max-w-3xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-drama text-gold/60 text-sm tracking-[0.5em] uppercase block mb-6">
            The Final Stroke
          </span>
          <h2 className="font-drama text-5xl md:text-7xl text-foreground tracking-wider mb-6">
            BEGIN YOUR
            <br />
            <span className="text-gradient-gold">LEGACY</span>
          </h2>
          <p className="text-muted-foreground text-lg font-light italic max-w-lg mx-auto">
            Tell us your vision. We&apos;ll craft the rest in ink.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          onSubmit={handleSubmit}
          className="relative space-y-8"
        >
          <div className="absolute -inset-px bg-gradient-to-b from-gold/20 via-transparent to-gold/10 rounded-none pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="font-display text-xs tracking-[0.2em] uppercase text-gold/60">
                Your Name
              </Label>
              <Input id="name" placeholder="Enter your name" required className="bg-transparent border-0 border-b border-gold/20 rounded-none focus-visible:ring-0 focus-visible:border-gold/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="font-display text-xs tracking-[0.2em] uppercase text-gold/60">
                Phone
              </Label>
              <Input id="phone" type="tel" placeholder="+91" required className="bg-transparent border-0 border-b border-gold/20 rounded-none focus-visible:ring-0 focus-visible:border-gold/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="font-display text-xs tracking-[0.2em] uppercase text-gold/60">
                Email
              </Label>
              <Input id="email" type="email" placeholder="your@email.com" required className="bg-transparent border-0 border-b border-gold/20 rounded-none focus-visible:ring-0 focus-visible:border-gold/50" />
            </div>
            <div className="space-y-2">
              <Label className="font-display text-xs tracking-[0.2em] uppercase text-gold/60">Style</Label>
              <Select>
                <SelectTrigger className="bg-transparent border-0 border-b border-gold/20 rounded-none">
                  <SelectValue placeholder="Choose your style" />
                </SelectTrigger>
                <SelectContent>
                  {TATTOO_STYLES.map((s) => (
                    <SelectItem key={s.name} value={s.name}>{s.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="placement" className="font-display text-xs tracking-[0.2em] uppercase text-gold/60">
                Placement
              </Label>
              <Input id="placement" placeholder="e.g. Full sleeve" className="bg-transparent border-0 border-b border-gold/20 rounded-none focus-visible:ring-0 focus-visible:border-gold/50" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="font-display text-xs tracking-[0.2em] uppercase text-gold/60">
              Your Vision
            </Label>
            <Textarea
              id="notes"
              placeholder="Describe the story you want told in ink..."
              rows={4}
              className="bg-transparent border border-gold/15 rounded-none focus-visible:ring-gold/30 resize-none"
            />
          </div>

          <div
            className="border border-dashed border-gold/15 p-8 text-center cursor-pointer hover:border-gold/40 transition-colors"
            onClick={() => fileRef.current?.click()}
            onKeyDown={(e) => e.key === "Enter" && fileRef.current?.click()}
            role="button"
            tabIndex={0}
          >
            <p className="font-display text-sm text-muted-foreground tracking-wider">
              Drop reference imagery — inspiration welcomed
            </p>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" />
          </div>

          <Button
            type="submit"
            size="xl"
            className="w-full rounded-none font-drama text-xl tracking-[0.3em] h-16"
            disabled={submitted}
          >
            {submitted ? (
              <>
                <CheckCircle className="h-5 w-5" />
                VISION RECEIVED
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                SUBMIT YOUR VISION
              </>
            )}
          </Button>
        </motion.form>
      </div>
    </section>
  )
}
