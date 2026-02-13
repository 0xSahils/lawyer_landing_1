"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-background">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">
        {/* Left Content */}
        <div
          className={`relative z-10 flex flex-1 flex-col justify-center px-6 pt-28 pb-16 lg:px-16 lg:pt-0 lg:pb-0 transition-all duration-1000 ${
            isVisible ? "animate-slide-in-left" : "opacity-0"
          }`}
        >
          <p className="text-sm tracking-widest text-secondary-foreground">
            Welcome My Portfolio
          </p>

          <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
            {"Hello, I'm Rajesh"}
            <br />
            <span className="text-primary">Senior Advocate</span>{" "}
            Lawyer.
          </h1>

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground">
            With over three decades of distinguished legal practice at the Supreme Court of India,
            championing justice in landmark cases that shaped the nation&apos;s legal landscape.
            Dedicated to upholding Constitutional values and protecting fundamental rights.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded bg-primary px-8 py-3 text-sm font-bold text-primary-foreground transition-all duration-300 hover:brightness-110 hover:shadow-lg hover:shadow-primary/20"
            >
              Hire Me
            </a>
          </div>

          {/* Social Icons */}
          <div className="mt-8 flex items-center gap-4">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded bg-card text-muted-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div
          className={`relative flex-1 transition-all duration-1000 delay-300 ${
            isVisible ? "animate-fade-in" : "opacity-0"
          }`}
        >
          <div className="relative h-[500px] w-full lg:h-full">
            <Image
              src="/images/hero-lawyer.jpg"
              alt="Adv. Rajesh Kumar Sharma"
              fill
              className="object-cover object-top"
              priority
            />
            {/* Dark overlay blending into background */}
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent lg:bg-none" />

            {/* Demo Badge */}
            <div className="absolute right-4 top-24 rounded bg-primary px-4 py-2 text-xs font-bold text-primary-foreground lg:top-28">
              30+ Years
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
