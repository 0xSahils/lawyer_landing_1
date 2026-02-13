"use client"

import { useEffect, useRef, useState } from "react"
import {
  Scale,
  Shield,
  Building2,
  Users,
  Landmark,
  FileText,
  Heart,
  Globe,
} from "lucide-react"

const practices = [
  {
    icon: Landmark,
    title: "Constitutional Law",
    description:
      "Defending fundamental rights and challenging unconstitutional legislation before the Supreme Court with deep expertise.",
  },
  {
    icon: Shield,
    title: "Criminal Law",
    description:
      "Expert representation in high-profile criminal matters including white-collar crimes and criminal appeals.",
  },
  {
    icon: Building2,
    title: "Corporate Law",
    description:
      "Advising leading corporations on mergers, acquisitions, SEBI regulations, and complex commercial disputes.",
  },
  {
    icon: Scale,
    title: "Civil Litigation",
    description:
      "Representing clients in property disputes, contract enforcement, and arbitration proceedings across Indian courts.",
  },
  {
    icon: Heart,
    title: "Human Rights",
    description:
      "Championing human rights causes through PILs, advocating for marginalized communities and influencing policy.",
  },
  {
    icon: Globe,
    title: "International Law",
    description:
      "Handling cross-border disputes, international arbitration, and cases involving bilateral treaties.",
  },
  {
    icon: FileText,
    title: "Tax & Revenue",
    description:
      "Representing clients in direct and indirect tax matters, GST disputes, and revenue litigation before ITAT.",
  },
  {
    icon: Users,
    title: "Best Approach",
    description:
      "Providing strategic legal counsel with a client-centric approach, ensuring the best possible outcomes.",
  },
]

export function PracticeAreas() {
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
    <section id="practice" ref={sectionRef} className="relative bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-block rounded bg-primary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            Services
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Our Expertise Spans{" "}
            <span className="text-primary">Various Industries</span>
          </h2>
        </div>

        {/* Practice Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {practices.map((practice, index) => (
            <div
              key={practice.title}
              className={`group relative overflow-hidden rounded-lg border border-border bg-background p-6 text-center transition-all duration-500 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10 transition-all duration-300 group-hover:bg-primary/20">
                <practice.icon className="h-7 w-7 text-primary" />
              </div>

              <h3 className="mb-3 font-serif text-lg font-bold text-foreground">
                {practice.title}
              </h3>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {practice.description}
              </p>

              {/* Hover accent */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
