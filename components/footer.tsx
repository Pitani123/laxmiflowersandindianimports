import { Phone, Mail, MapPin, Clock, Instagram, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="/images/laxmi-logo.png" 
                alt="Laxmi Flowers Logo" 
                className="h-16 w-16 object-contain"
              />
              <h3 className="font-serif text-2xl font-bold">Laxmi Flowers</h3>
            </div>
            <p className="text-xs italic text-accent">Authentic Indian Traditions in the USA</p>
            <p className="text-sm leading-relaxed text-background/80">
              A long-standing tradition of bringing beauty to your celebrations. 
              Your trusted source for fresh flowers, garlands, and authentic Indian items.
            </p>
          </div>

          {/* Contact - Main Store */}
          <div>
            <h4 className="mb-4 font-semibold">Main Store (Aubrey, TX)</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm text-background/70">
                  2881 FM1385<br />
                  Aubrey, TX 76227, USA
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a href="tel:+14699889029" className="text-sm text-background/70 hover:text-accent">
                  +1-469-988-9029
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a href="mailto:laxmiflowers.aubrey@gmail.com" className="text-sm text-background/70 hover:text-accent">
                  laxmiflowers.aubrey@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm text-background/70">
                  Mon - Sun: 10AM - 11PM
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href="https://instagram.com/laxmiflowers.aubrey?stkn=cG02MGZpMm9jeXUw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-background/70 hover:text-accent"
                >
                  Instagram
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href="https://chat.whatsapp.com/GEgvvk1J6Oq85v2UrfDC0o"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-background/70 hover:text-accent"
                >
                  WhatsApp Group
                </a>
              </li>
            </ul>
          </div>

          {/* Contact - McKinney Store */}
          <div>
            <h4 className="mb-4 font-semibold">McKinney, TX Store</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm text-background/70">
                  6701 Collin McKinney Pkwy, Suite 103<br />
                  (Left side of India Bazar Store)<br />
                  McKinney, TX 75070, USA
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a href="tel:+16824396439" className="text-sm text-background/70 hover:text-accent">
                  +1 (682) 439-6439
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a href="mailto:laxmiflowers.aubrey@gmail.com" className="text-sm text-background/70 hover:text-accent">
                  laxmiflowers.aubrey@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm text-background/70">
                  Monday - Tuesday: 1 PM - 7 PM<br />
                  Wednesday - Sunday: 11 AM - 8 PM<br />
                  Festival & seasonal: 10 AM - 10 PM
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href="https://instagram.com/laxmiflowers.mckinney?stkn=azNrczJydDR1bGV4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-background/70 hover:text-accent"
                >
                  Instagram
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href="https://chat.whatsapp.com/INStRLrOcoNCIFEOpcInXw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-background/70 hover:text-accent"
                >
                  WhatsApp Group
                </a>
              </li>
            </ul>
          </div>

          {/* Contact - Edison Store */}
          <div>
            <h4 className="mb-4 font-semibold">Edison, NJ Store</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm text-background/70">
                  1655 Oak Tree Rd<br />
                  Edison, NJ, USA
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a href="tel:+17327999567" className="text-sm text-background/70 hover:text-accent">
                  732-799-9567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a href="mailto:laxmiflowers.edison@gmail.com" className="text-sm text-background/70 hover:text-accent">
                  laxmiflowers.edison@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm text-background/70">
                  Mon - Sun: 10AM - 8:30PM
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href="https://instagram.com/laxmiflowers.nj?stkn=MTl4cTQ1MXQ4NGdnNA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-background/70 hover:text-accent"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-background/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-background/60">
              © {new Date().getFullYear()} Laxmi Flowers. All rights reserved.
            </p>
            <p className="text-sm text-background/60">
              Serving the community with love and tradition
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
