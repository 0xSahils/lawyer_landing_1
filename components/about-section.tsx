"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

const details = [
  { label: "Enrollment", value: "Bar Council, 1994" },
  { label: "Degree", value: "LL.M., NLU Delhi" },
  { label: "Court", value: "Supreme Court of India" },
  { label: "Mail", value: "adv.rksharma@counsel.in" },
  { label: "Phone", value: "+91 98765 43210" },
  { label: "LinkedIn", value: "@rksharma_adv" },
  { label: "Location", value: "New Delhi, India" },
  { label: "Availability", value: "By Appointment" },
]

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-card py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Image */}
          <div
            className={`relative flex-shrink-0 transition-all duration-1000 ${
              isVisible ? "animate-slide-in-left" : "opacity-0"
            }`}
          >
            <div className="relative h-[400px] w-[320px] overflow-hidden rounded-lg sm:h-[480px] sm:w-[380px]">
              <Image
                src="/images/about-lawyer.jpg"
                alt="Adv. Rajesh Kumar Sharma in his office"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent" />
            </div>
          </div>

          {/* Content */}
          <div
            className={`flex-1 transition-all duration-1000 delay-300 ${
              isVisible ? "animate-slide-in-right" : "opacity-0"
            }`}
          >
            <span className="inline-block rounded bg-primary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              About Me
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold text-foreground sm:text-4xl">
              Rajesh Kumar Sharma
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {"I'm a Lawyer, and I'm very passionate and dedicated to my work. With 30+ years experience as a professional Senior Advocate at the Supreme Court of India, I have acquired the skills and knowledge necessary to make your case a success. I enjoy every step of the legal process, from discussion and collaboration to arguing before the highest court."}
            </p>

            {/* Details Grid */}
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {details.map((detail) => (
                <div key={detail.label} className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground">
                    {detail.label}
                  </span>
                  <span className="text-sm text-primary">:</span>
                  <span className="text-sm text-muted-foreground">{detail.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button className="rounded bg-primary px-8 py-3 text-sm font-bold text-primary-foreground transition-all duration-300 hover:brightness-110 hover:shadow-lg hover:shadow-primary/20">
                Download CV
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
