import React, { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

const screens = [
  { src: '/assets/loopedin/loopedin_1.png', label: 'Create', caption: 'Loops, Flicks, Thoughts & Events' },
  { src: '/assets/loopedin/loopedin_2.png', label: 'Feed', caption: 'Stories, posts, music & events' },
  { src: '/assets/loopedin/loopedin_3.png', label: 'Filters', caption: 'All · Loops · Thoughts · Flicks' },
  { src: '/assets/loopedin/loopedin_8.png', label: 'Loops', caption: 'Full-screen iPhone loop player' },
  { src: '/assets/loopedin/loopedin_15.png', label: 'Liked', caption: 'Engage · Add to loop · Music' },
  { src: '/assets/loopedin/loopedin_9.png', label: 'Discover', caption: 'Loops with location context' },
  { src: '/assets/loopedin/loopedin_10.png', label: 'Comments', caption: 'Bottom sheet conversations' },
  { src: '/assets/loopedin/loopedin_14.png', label: 'Replies', caption: 'Threaded reply threads' },
  { src: '/assets/loopedin/loopedin_12.png', label: 'Type', caption: 'Comment composer + iOS keyboard' },
  { src: '/assets/loopedin/loopedin_7.png', label: 'Share', caption: 'Share to friends & socials' },
  { src: '/assets/loopedin/loopedin_11.png', label: 'Friends', caption: 'Direct share with neon cards' },
  { src: '/assets/loopedin/loopedin_13.png', label: 'Search', caption: 'Search users while sharing' },
  { src: '/assets/loopedin/loopedin_4.png', label: 'Profile', caption: 'Flicks, Loops, Thoughts & Events' },
  { src: '/assets/loopedin/loopedin_5.png', label: 'Flicks', caption: 'Edit profile media grid' },
  { src: '/assets/loopedin/loopedin_6.png', label: 'Music', caption: 'Add trending tracks' },
]

function LoopedInCarousel() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef(null)
  const touchDeltaX = useRef(0)
  const chipsRef = useRef(null)

  const goTo = useCallback((next, dir = 1) => {
    setDirection(dir)
    setIndex(((next % screens.length) + screens.length) % screens.length)
  }, [])

  const next = useCallback(() => goTo(index + 1, 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index])

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setDirection(1)
      setIndex((prevIdx) => (prevIdx + 1) % screens.length)
    }, 3600)
    return () => clearInterval(timer)
  }, [paused])

  useEffect(() => {
    const row = chipsRef.current
    if (!row) return
    const active = row.querySelector('[data-active="true"]')
    if (!active) return
    // Scroll only the chips row horizontally — never move the page
    const target =
      active.offsetLeft - row.clientWidth / 2 + active.clientWidth / 2
    row.scrollTo({
      left: Math.max(0, target),
      behavior: 'smooth',
    })
  }, [index])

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
    if (Math.abs(touchDeltaX.current) > 40) {
      if (touchDeltaX.current < 0) next()
      else prev()
    }
    touchStartX.current = null
    touchDeltaX.current = 0
    setPaused(false)
  }

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 50 : -50, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -50 : 50, opacity: 0 }),
  }

  const active = screens[index]

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-[#0B0E14] via-[#1a1030] to-[#0B0E14]">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="text-center lg:text-left order-2 lg:order-1">
            <p className="text-pink-400 font-semibold tracking-widest uppercase text-sm mb-3">
              Featured Product · iPhone UI
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              LoopedIn — Swipe the iPhone Screens
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-xl mx-auto lg:mx-0">
              Real LoopedIn product screens designed for iPhone: loops player, comments, share sheets,
              profile, flicks, and music — swipe through the full flow.
            </p>

            <div
              ref={chipsRef}
              className="chips-scroll flex gap-2 mb-8 overflow-x-auto pb-2 justify-start"
            >
              {screens.map((screen, i) => (
                <button
                  key={screen.src}
                  type="button"
                  data-active={i === index}
                  onClick={() => goTo(i, i > index ? 1 : -1)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition ${
                    i === index
                      ? 'bg-gradient-to-r from-cyan-400 to-pink-500 text-white'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  {screen.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link
                to="/project/7"
                className="inline-flex items-center justify-center bg-gradient-to-r from-cyan-400 to-pink-500 text-white font-semibold py-3 px-6 rounded-xl shadow-lg shadow-pink-500/20 hover:opacity-95 transition"
              >
                View LoopedIn Details
              </Link>
              <p className="text-sm text-gray-400 self-center">
                {index + 1} / {screens.length} · {active.caption}
              </p>
            </div>
          </div>

          <div
            className="relative flex justify-center order-1 lg:order-2"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(236,72,153,0.28),_transparent_60%)] pointer-events-none" />

            {/* iPhone frame */}
            <div className="relative w-[250px] sm:w-[290px]">
              <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-br from-cyan-400/35 via-fuchsia-500/25 to-pink-500/35 blur-2xl" />

              <div className="relative rounded-[2.6rem] bg-[#1c1c1e] p-[10px] shadow-[0_25px_80px_rgba(0,0,0,0.55)] ring-1 ring-white/20">
                {/* side buttons hint */}
                <div className="absolute -left-[2px] top-28 w-[3px] h-8 rounded-l bg-[#3a3a3c]" />
                <div className="absolute -left-[2px] top-40 w-[3px] h-12 rounded-l bg-[#3a3a3c]" />
                <div className="absolute -right-[2px] top-36 w-[3px] h-16 rounded-r bg-[#3a3a3c]" />

                <div className="relative aspect-[9/19.5] rounded-[2.1rem] overflow-hidden bg-black">
                  {/* Dynamic Island */}
                  <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-[98px] h-[28px] bg-black rounded-full shadow-inner" />

                  <AnimatePresence initial={false} custom={direction} mode="wait">
                    <motion.img
                      key={active.src}
                      src={active.src}
                      alt={`LoopedIn ${active.label}`}
                      custom={direction}
                      variants={variants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.32, ease: 'easeOut' }}
                      className="absolute inset-0 w-full h-full object-cover object-top select-none"
                      draggable={false}
                    />
                  </AnimatePresence>

                  {/* Home indicator */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 w-28 h-1 rounded-full bg-white/70" />
                </div>
              </div>

              <button
                type="button"
                aria-label="Previous LoopedIn screen"
                onClick={prev}
                className="absolute -left-4 sm:-left-12 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-slate-900 shadow-lg hover:scale-105 transition flex items-center justify-center"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next LoopedIn screen"
                onClick={next}
                className="absolute -right-4 sm:-right-12 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-slate-900 shadow-lg hover:scale-105 transition flex items-center justify-center"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center gap-1.5 flex-wrap max-w-xl mx-auto">
          {screens.map((screen, i) => (
            <button
              key={`dot-${screen.src}`}
              type="button"
              aria-label={`Go to ${screen.label}`}
              onClick={() => goTo(i, i > index ? 1 : -1)}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-6 bg-pink-500' : 'w-2 bg-white/25 hover:bg-white/45'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default LoopedInCarousel
