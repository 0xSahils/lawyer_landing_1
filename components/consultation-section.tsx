"use client"

import { useEffect, useRef, useState } from "react"
import { Phone, Mail, MapPin, Clock, MessageCircle, Calendar, ArrowRight } from "lucide-react"

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+91 98765 43210", subtext: "Mon-Sat, 9am-6pm IST" },
  { icon: Mail, label: "Email", value: "adv.rksharma@counsel.in", subtext: "Response within 24 hours" },
  { icon: MapPin, label: "Office", value: "Chamber No. 42, Supreme Court", subtext: "Tilak Marg, New Delhi - 110001" },
  { icon: Clock, label: "Hours", value: "By Appointment Only", subtext: "Available for urgent matters" },
]

export function ConsultationSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="relative bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          className={`mx-auto mb-16 max-w-2xl text-center transition-all duration-1000 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <span className="inline-block rounded bg-primary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            Book a Consultation
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Schedule Your <span className="text-primary">Legal Consultation</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Take the first step towards resolving your legal matter. Reach out for a confidential consultation.
          </p>
        </div>

        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          {/* Contact Info */}
          <div
            className={`flex-1 transition-all duration-1000 ${
              isVisible ? "animate-slide-in-left" : "opacity-0"
            }`}
          >
            <h3 className="mb-6 font-serif text-xl font-bold text-foreground">Get in Touch</h3>
            <div className="flex flex-col gap-4">
              {contactInfo.map((info) => (
                <div
                  key={info.label}
                  className="flex items-start gap-4 rounded-lg border border-border bg-card p-5 transition-all duration-300 hover:border-primary/30"
                >
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <info.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">{info.label}</p>
                    <p className="mt-0.5 font-medium text-foreground">{info.value}</p>
                    <p className="text-xs text-muted-foreground">{info.subtext}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div
            className={`flex flex-1 flex-col gap-6 transition-all duration-1000 delay-300 ${
              isVisible ? "animate-slide-in-right" : "opacity-0"
            }`}
          >
            <a
              href="tel:+919876543210"
              className="group flex items-center gap-6 rounded-lg border border-border bg-card p-8 transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20">
                <Phone className="h-7 w-7 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-serif text-lg font-bold text-foreground">Call Now</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Speak directly with our office for immediate assistance.
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary" />
            </a>

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-6 rounded-lg border border-border bg-card p-8 transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20">
                <MessageCircle className="h-7 w-7 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-serif text-lg font-bold text-foreground">WhatsApp</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Send us a message on WhatsApp for a quick response.
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary" />
            </a>

            <a
              href="mailto:adv.rksharma@counsel.in"
              className="group flex items-center gap-6 rounded-lg border border-border bg-card p-8 transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20">
                <Mail className="h-7 w-7 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-serif text-lg font-bold text-foreground">Email Us</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Send a detailed description of your legal matter via email.
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary" />
            </a>

            <a
              href="#contact"
              className="group flex items-center gap-6 rounded-lg border border-primary/30 bg-primary/5 p-8 transition-all duration-300 hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-primary/20 transition-colors duration-300 group-hover:bg-primary/30">
                <Calendar className="h-7 w-7 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-serif text-lg font-bold text-foreground">Book Appointment</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Schedule an in-person consultation at our Supreme Court chambers.
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
