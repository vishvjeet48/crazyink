import { InstagramIcon, FacebookIcon, YoutubeIcon } from "@/components/icons/SocialIcons"
import { InkSpreadBackground } from "@/components/backgrounds/InkSpreadBackground"
import { EMAIL, PHONE, ADDRESS, WHATSAPP_URL } from "@/data/siteData"

const SOCIAL_LINKS = [
  { icon: InstagramIcon, href: "https://instagram.com", label: "Instagram" },
  { icon: FacebookIcon, href: "https://facebook.com", label: "Facebook" },
  { icon: YoutubeIcon, href: "https://youtube.com", label: "YouTube" },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5">
      <InkSpreadBackground variant="dark" intensity="subtle" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="text-center mb-16">
          <h2 className="font-drama text-4xl md:text-6xl text-foreground tracking-[0.15em] mb-4">
            CRAZY INK
          </h2>
          <p className="font-display text-gold/60 italic text-lg tracking-wide">
            Koregaon Park · Pune
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <div className="text-center md:text-left space-y-2">
            <p className="text-muted-foreground text-sm font-light max-w-xs">{ADDRESS}</p>
            <a href={`tel:${PHONE}`} className="block text-foreground hover:text-gold transition-colors text-sm">
              {PHONE}
            </a>
            <a href={`mailto:${EMAIL}`} className="block text-foreground hover:text-gold transition-colors text-sm">
              {EMAIL}
            </a>
          </div>

          <div className="flex gap-6">
            {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-12 h-12 flex items-center justify-center text-muted-foreground hover:text-gold border border-white/5 hover:border-gold/30 transition-all duration-500"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-drama text-lg tracking-[0.2em] text-gold hover:text-gold-light transition-colors"
          >
            WHATSAPP US
          </a>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-xs text-muted-foreground/60 tracking-wider">
            &copy; {new Date().getFullYear()} Crazy Ink. All rights reserved.
          </p>
          <p className="font-display text-xs text-muted-foreground/40 italic">
            Ink is immortal.
          </p>
        </div>
      </div>
    </footer>
  )
}
