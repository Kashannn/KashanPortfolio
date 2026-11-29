import React, { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const slides = [
  {
    src: '/showcase/crypto-app.png',
    title: 'FinTrack',
    subtitle: 'Crypto & Portfolio Tracker',
    tag: 'Fintech UI',
  },
  {
    src: '/showcase/dentascan.png',
    title: 'DentaScan',
    subtitle: 'AI Dental Health Companion',
    tag: 'Health Tech',
  },
  {
    src: '/showcase/chef-app.png',
    title: 'Chef Companion',
    subtitle: 'Recipes, Rankings & Cooking Streaks',
    tag: 'Lifestyle',
  },
  {
    src: '/showcase/fitness-app.png',
    title: 'AI Fitness Coach',
    subtitle: 'Personalized Plans & Power Score',
    tag: 'Fitness',
  },
  {
    src: '/showcase/zenspace.png',
    title: 'ZenSpace',
    subtitle: 'Meditation & Ambient Mixer',
    tag: 'Wellness',
  },
]

function ShowcaseCarousel() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef(null)
  const touchDeltaX = useRef(0)

  const goTo = useCallback((next, dir = 1) => {
    setDirection(dir)
    setIndex((prev) => {
      const length = slides.length
      return (next + length) % length
    })
  }, [])

  const next = useCallback(() => goTo(index + 1, 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index])

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setDirection(1)
      setIndex((prev) => (prev + 1) % slides.length)
    }, 4200)
    return () => clearInterval(timer)
  }, [paused])

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
    touchDeltaX.current = 0
    setPaused(true)
  }

  const onTouchMove = (e) => {
    if (touchStartX.current == null) return
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current
  }

  const onTouchEnd = () => {
    if (Math.abs(touchDeltaX.current) > 50) {
      if (touchDeltaX.current < 0) next()
      else prev()
    }
    touchStartX.current = null
    touchDeltaX.current = 0
    setPaused(false)
  }

  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.98,
    }),
  }

  const slide = slides[index]

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="container mx-auto">
        <div className="text-center mb-10">
          <p className="text-blue-400 font-semibold tracking-wide uppercase text-sm mb-3">
            UI Showcase
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Swipe Through Selected Designs
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A glimpse of product interfaces I have designed and built — swipe or let them auto-play.
          </p>
        </div>

        <div
          className="relative max-w-5xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div className="relative overflow-hidden rounded-2xl bg-slate-800/40 ring-1 ring-white/10 shadow-2xl">
            <div className="aspect-[16/10] md:aspect-[16/9] relative">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.img
                  key={slide.src}
                  src={slide.src}
                  alt={slide.title}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="absolute inset-0 w-full h-full object-cover object-center select-none"
                  draggable={false}
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                  <span className="inline-block mb-2 text-xs font-semibold uppercase tracking-wider text-blue-300 bg-blue-500/20 border border-blue-400/30 px-3 py-1 rounded-full">
                    {slide.tag}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">{slide.title}</h3>
                  <p className="text-gray-300 mt-1">{slide.subtitle}</p>
                </div>
                <p className="text-sm text-gray-400">
                  {index + 1} / {slides.length}
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label="Previous slide"
            onClick={prev}
            className="absolute left-2 md:-left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/95 text-slate-900 shadow-lg hover:bg-white transition flex items-center justify-center"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={next}
            className="absolute right-2 md:-right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/95 text-slate-900 shadow-lg hover:bg-white transition flex items-center justify-center"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="flex justify-center gap-2 mt-6">
            {slides.map((item, i) => (
              <button
                key={item.src}
                type="button"
                aria-label={`Go to ${item.title}`}
                onClick={() => goTo(i, i > index ? 1 : -1)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === index ? 'w-8 bg-blue-500' : 'w-2.5 bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ShowcaseCarousel
