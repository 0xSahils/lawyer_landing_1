"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Play, X } from "lucide-react"

export function VideoSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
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
    <section ref={sectionRef} className="relative overflow-hidden bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-block rounded bg-primary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            Featured Video
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-foreground sm:text-4xl">
            Defending Rights,{" "}
            <span className="text-primary">Defining Justice</span>
          </h2>
        </div>

        <div
          className={`relative mx-auto max-w-4xl transition-all duration-1000 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <div className="group relative aspect-video cursor-pointer overflow-hidden rounded-lg border border-border">
            <Image
              src="/images/courtroom.jpg"
              alt="Courtroom interior"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-background/50 transition-all duration-300 group-hover:bg-background/40" />

            <button
              onClick={() => setIsPlaying(true)}
              className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
              aria-label="Play video"
            >
              <div className="absolute h-24 w-24 animate-ping rounded-full bg-primary/20" />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-primary transition-transform duration-300 group-hover:scale-110">
                <Play className="ml-1 h-8 w-8 text-primary-foreground" fill="currentColor" />
              </div>
            </button>

            <div className="absolute bottom-4 right-4 rounded bg-background/80 px-3 py-1 text-xs text-foreground backdrop-blur-sm">
              12:34
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              "Landmark PIL on Environmental Rights",
              "Constitutional Amendment Challenge",
              "Right to Privacy Advocacy",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-all duration-300 hover:border-primary/30"
              >
                <div className="h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                <span className="text-sm text-secondary-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isPlaying && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm">
          <button
            onClick={() => setIsPlaying(false)}
            className="absolute right-6 top-6 rounded-full bg-card p-3 text-foreground transition-colors hover:bg-secondary"
            aria-label="Close video"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="aspect-video w-full max-w-4xl overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex h-full items-center justify-center">
              <p className="text-center text-muted-foreground">
                Video player placeholder<br />
                <span className="text-xs">(Connect your video source here)</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
