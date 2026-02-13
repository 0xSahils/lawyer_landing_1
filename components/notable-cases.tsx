"use client"

import { useEffect, useRef, useState } from "react"
import { Scale, ArrowUpRight, Bookmark } from "lucide-react"

const cases = [
  {
    title: "Sharma v. Union of India",
    court: "Supreme Court of India",
    year: "2023",
    category: "Constitutional Law",
    description:
      "A landmark case challenging the constitutionality of certain provisions of the IT Act, resulting in strengthened digital privacy protections for citizens.",
    outcome: "Favorable - Provisions struck down",
  },
  {
    title: "State of Maharashtra v. Patel Industries",
    court: "Supreme Court of India",
    year: "2022",
    category: "Corporate Law",
    description:
      "Successfully defended a major industrial conglomerate against government overreach in environmental compliance regulations.",
    outcome: "Favorable - Client acquitted",
  },
  {
    title: "PIL: Clean Yamuna Campaign",
    court: "Supreme Court of India",
    year: "2021",
    category: "Environmental Law",
    description:
      "Filed and argued a Public Interest Litigation compelling governments to take decisive action on Yamuna River pollution.",
    outcome: "Favorable - Directions issued",
  },
  {
    title: "Deshmukh v. State of Rajasthan",
    court: "Supreme Court of India",
    year: "2020",
    category: "Criminal Law",
    description:
      "High-profile criminal appeal resulting in the exoneration of three wrongfully convicted individuals after 12 years.",
    outcome: "Favorable - Acquittal upheld",
  },
]

export function NotableCases() {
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
    <section id="cases" ref={sectionRef} className="relative bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-block rounded bg-primary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            Notable Cases
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Landmark <span className="text-primary">Legal Victories</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {cases.map((caseItem, index) => (
            <div
              key={caseItem.title}
              className={`group relative overflow-hidden rounded-lg border border-border bg-card p-6 transition-all duration-500 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 lg:p-8 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Scale className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">{caseItem.court}</p>
                    <p className="text-xs text-primary">{caseItem.year}</p>
                  </div>
                </div>
                <span className="rounded bg-primary/15 px-3 py-1 text-xs font-medium text-primary">
                  {caseItem.category}
                </span>
              </div>

              <h3 className="mb-3 font-serif text-xl font-bold text-foreground transition-colors duration-300 group-hover:text-primary">
                {caseItem.title}
              </h3>

              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                {caseItem.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bookmark className="h-4 w-4 text-primary" />
                  <span className="text-xs font-medium text-primary/80">{caseItem.outcome}</span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:text-primary" />
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
