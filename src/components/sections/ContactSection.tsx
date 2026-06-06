import { motion } from "framer-motion"
import { MapPin, Phone, Mail, MessageCircle, Navigation, Clock } from "lucide-react"
import { InkSpreadBackground } from "@/components/backgrounds/InkSpreadBackground"
import { ADDRESS, PHONE, EMAIL, WHATSAPP_URL, BUSINESS_HOURS, MAP_EMBED_URL } from "@/data/siteData"
import { useInView } from "@/hooks/useInView"

export function ContactSection() {
  const { ref, isInView } = useInView(0.15)

  return (
    <section id="contact" className="relative py-32 md:py-40 overflow-hidden">
      <InkSpreadBackground variant="dark" intensity="subtle" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="font-drama text-gold/60 text-sm tracking-[0.5em] uppercase block mb-6">
            Find the Studio
          </span>
          <h2 className="font-drama text-5xl md:text-7xl text-foreground tracking-wider">
            THE SANCTUARY
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-10"
          >
            <div className="group">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-gold mt-1 shrink-0" />
                <div>
                  <h3 className="font-display text-sm tracking-[0.2em] uppercase text-gold/60 mb-2">Location</h3>
                  <p className="text-foreground text-lg font-light leading-relaxed">{ADDRESS}</p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="h-5 w-5 text-gold mt-1 shrink-0" />
              <div>
                <h3 className="font-display text-sm tracking-[0.2em] uppercase text-gold/60 mb-2">Call</h3>
                <a href={`tel:${PHONE}`} className="text-foreground text-lg font-light hover:text-gold transition-colors">
                  {PHONE}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="h-5 w-5 text-gold mt-1 shrink-0" />
              <div>
                <h3 className="font-display text-sm tracking-[0.2em] uppercase text-gold/60 mb-2">Write</h3>
                <a href={`mailto:${EMAIL}`} className="text-foreground text-lg font-light hover:text-gold transition-colors">
                  {EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="h-5 w-5 text-gold mt-1 shrink-0" />
              <div>
                <h3 className="font-display text-sm tracking-[0.2em] uppercase text-gold/60 mb-3">Hours</h3>
                <div className="space-y-2">
                  {BUSINESS_HOURS.map((bh) => (
                    <div key={bh.day} className="flex justify-between gap-8 text-base font-light">
                      <span className="text-muted-foreground">{bh.day}</span>
                      <span className="text-foreground">{bh.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-display text-sm tracking-[0.15em] uppercase text-gold hover:text-gold-light transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={`tel:${PHONE}`}
                className="inline-flex items-center gap-2 font-display text-sm tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors"
              >
                <Phone className="h-4 w-4" />
                Call
              </a>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-display text-sm tracking-[0.15em] uppercase text-muted-foreground hover:text-gold transition-colors"
              >
                <Navigation className="h-4 w-4" />
                Directions
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="relative h-[450px] lg:h-[500px] overflow-hidden border border-gold/10"
          >
            <iframe
              title="Crazy Ink Tattoo Studio — Koregaon Park, Pune"
              src={MAP_EMBED_URL}
              className="w-full h-full border-0 grayscale contrast-125 opacity-70 hover:opacity-100 transition-opacity duration-700"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute inset-0 pointer-events-none border border-gold/10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
