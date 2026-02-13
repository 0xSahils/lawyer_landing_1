"use client"

import { useEffect, useRef, useState } from "react"
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    name: "Justice (Retd.) Vikram Mehta",
    role: "Former Judge, Delhi High Court",
    quote:
      "Adv. Sharma's command over constitutional law is extraordinary. His arguments are meticulously researched, eloquently presented, and deeply rooted in the principles of justice.",
    rating: 5,
  },
  {
    name: "Arun Mittal",
    role: "Chairman, Mittal Industries Ltd.",
    quote:
      "We have relied on Adv. Sharma's counsel for over fifteen years. His strategic approach to corporate litigation has been invaluable to our organization.",
    rating: 5,
  },
  {
    name: "Dr. Priya Deshmukh",
    role: "Human Rights Activist & Professor",
    quote:
      "Adv. Sharma's dedication to human rights causes goes beyond the courtroom. His pro bono work for marginalized communities has fundamentally changed lives.",
    rating: 5,
  },
  {
    name: "Sanjay Reddy",
    role: "Managing Partner, Reddy & Associates",
    quote:
      "His ability to dissect complex legal issues and present them with clarity and conviction before the Supreme Court is remarkable. He sets the gold standard for advocacy.",
    rating: 5,
  },
  {
    name: "Meera Kapoor",
    role: "Director, Kapoor Foundation",
    quote:
      "When our foundation faced a critical legal challenge, Adv. Sharma not only won the case but did so in a manner that created a positive precedent for the entire sector.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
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

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative overflow-hidden bg-card py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          className={`mx-auto mb-16 max-w-2xl text-center transition-all duration-1000 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <span className="inline-block rounded bg-primary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            Testimonials
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
        </div>

        <div className="mx-auto max-w-4xl">
          <div
            className={`relative rounded-lg border border-border bg-background p-8 lg:p-12 transition-all duration-500 ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
            style={{ animationDelay: "200ms" }}
          >
            <div className="absolute -top-6 left-8 flex h-12 w-12 items-center justify-center rounded bg-primary">
              <Quote className="h-5 w-5 text-primary-foreground" />
            </div>

            <div className="mb-6 flex items-center gap-1 pt-4">
              {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                <Star key={i} className="h-5 w-5 text-primary" fill="currentColor" />
              ))}
            </div>

            <blockquote className="mb-8 font-serif text-lg leading-relaxed text-secondary-foreground italic lg:text-xl">
              &ldquo;{testimonials[currentIndex].quote}&rdquo;
            </blockquote>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded bg-primary/15 font-serif text-lg font-bold text-primary">
                  {testimonials[currentIndex].name.charAt(0)}
                </div>
                <div>
                  <p className="font-serif text-base font-bold text-foreground">
                    {testimonials[currentIndex].name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonials[currentIndex].role}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="flex h-10 w-10 items-center justify-center rounded border border-border text-secondary-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={next}
                  className="flex h-10 w-10 items-center justify-center rounded border border-border text-secondary-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "w-8 bg-primary"
                      : "w-2 bg-border"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
