import { Scale, ArrowUp, Phone, Mail, MapPin } from "lucide-react"

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Practice Areas", href: "#practice" },
  { label: "Achievements", href: "#achievements" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
]

const practiceLinks = [
  "Constitutional Law",
  "Criminal Law",
  "Corporate Law",
  "Civil Litigation",
  "Human Rights",
  "International Law",
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <Scale className="h-6 w-6 text-primary" />
              <span className="font-serif text-lg font-bold text-foreground">
                RK<span className="text-primary">Sharma</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Distinguished Senior Advocate at the Supreme Court of India, committed to
              upholding the Constitution and delivering justice with integrity.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Practice Areas
            </h4>
            <ul className="flex flex-col gap-3">
              {practiceLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#practice"
                    className="text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Contact
            </h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <p className="text-sm text-muted-foreground">
                  Chamber No. 42, Supreme Court of India,
                  <br />
                  Tilak Marg, New Delhi - 110001
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-primary" />
                <p className="text-sm text-muted-foreground">+91 98765 43210</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-primary" />
                <p className="text-sm text-muted-foreground">adv.rksharma@counsel.in</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            2026 Adv. Rajesh Kumar Sharma. All rights reserved. | Bar Council Registration No. D/1234/1994
          </p>
          <a
            href="#home"
            className="flex h-10 w-10 items-center justify-center rounded border border-border text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
