"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Trophy, Star, BookOpen, Gavel, Award, TrendingUp } from "lucide-react"

const counters = [
  { icon: Gavel, value: 5000, suffix: "+", label: "Cases Argued" },
  { icon: Trophy, value: 850, suffix: "+", label: "Landmark Victories" },
  { icon: Star, value: 30, suffix: "+", label: "Years of Practice" },
  { icon: BookOpen, value: 120, suffix: "+", label: "Published Articles" },
]

const achievements = [
  {
    year: "2024",
    title: "Senior Advocate Designation Renewed",
    description: "Re-designated as Senior Advocate by the Supreme Court for exceptional contributions to constitutional jurisprudence.",
  },
  {
    year: "2022",
    title: "Padma Shri Nominee",
    description: "Nominated for the Padma Shri award in recognition of distinguished service in the field of law and justice.",
  },
  {
    year: "2020",
    title: "Best Advocate Award - SCBA",
    description: "Received the prestigious Best Advocate Award from the Supreme Court Bar Association.",
  },
  {
    year: "2018",
    title: "National Law Day Honor",
    description: "Honored by the President of India on National Law Day for contributions to human rights and constitutional law.",
  },
  {
    year: "2015",
    title: "International Jurist Fellowship",
    description: "Selected as a Fellow of the International Commission of Jurists, Geneva.",
  },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) setHasStarted(true)
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [hasStarted])

  useEffect(() => {
    if (!hasStarted) return
    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [hasStarted, value])

  return (
    <div ref={ref} className="font-serif text-4xl font-bold text-primary lg:text-5xl">
      {count.toLocaleString()}{suffix}
    </div>
  )
}

export function AchievementsSection() {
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
    <section id="achievements" ref={sectionRef} className="relative overflow-hidden">
      {/* Stats Banner */}
      <div className="relative py-20">
        <div className="absolute inset-0">
          <Image
            src="/images/law-office.jpg"
            alt="Law office background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-background/90" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {counters.map((counter) => (
              <div key={counter.label} className="flex flex-col items-center text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-primary/20 bg-primary/10">
                  <counter.icon className="h-6 w-6 text-primary" />
                </div>
                <AnimatedCounter value={counter.value} suffix={counter.suffix} />
                <p className="mt-1 text-sm text-muted-foreground">{counter.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-card py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="inline-block rounded bg-primary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              Achievements
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
              Milestones of <span className="text-primary">Excellence</span>
            </h2>
          </div>

          <div className="relative mx-auto max-w-3xl">
            <div className="absolute left-8 top-0 h-full w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent lg:left-1/2" />

            {achievements.map((achievement, index) => (
              <div
                key={achievement.year}
                className={`relative mb-12 flex items-start gap-6 last:mb-0 ${
                  isVisible ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="relative z-10 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border-2 border-primary/40 bg-background">
                  <Award className="h-5 w-5 text-primary" />
                </div>

                <div className="flex-1 rounded-lg border border-border bg-background p-5 transition-all duration-300 hover:border-primary/30">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="rounded bg-primary/20 px-2.5 py-0.5 text-xs font-semibold text-primary">
                      {achievement.year}
                    </span>
                    <TrendingUp className="h-3 w-3 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-foreground">
                    {achievement.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
