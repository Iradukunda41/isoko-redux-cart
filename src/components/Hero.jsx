import { useEffect, useState } from "react"

const HERO_SLIDES = [
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/6/68/Kigali_Market.jpg",
    alt: "Fresh produce at a Rwandan market",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Rwandan-Coffee-Beans.jpg",
    alt: "Rwandan coffee beans",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Agaseke_k%27Ibwami.jpg",
    alt: "Handwoven baskets",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/4/47/Honey_jar_%28411317929%29.jpg",
    alt: "Local honey and groceries",
  },
]

const INTERVAL = 5000

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [failedSrcs, setFailedSrcs] = useState({})

  const activeSlides = HERO_SLIDES.filter((slide) => !failedSrcs[slide.src])
  const slideCount = activeSlides.length
  const safeCurrent = slideCount > 0 ? current % slideCount : 0

  useEffect(() => {
    if (paused || slideCount <= 1) return
    const id = setInterval(() => {
      setCurrent((i) => (i + 1) % slideCount)
    }, INTERVAL)
    return () => clearInterval(id)
  }, [paused, slideCount])

  const goToPrev = () => {
    if (slideCount <= 1) return
    setCurrent((i) => (i - 1 + slideCount) % slideCount)
  }

  const goToNext = () => {
    if (slideCount <= 1) return
    setCurrent((i) => (i + 1) % slideCount)
  }

  const handleImageError = (src) => {
    setFailedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }))
  }

  return (
    <section
      aria-label="Featured Rwandan products"
      className="relative flex h-[calc(100svh-9.5rem)] min-h-[480px] max-h-[780px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-900"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setPaused(false)
        }
      }}
    >
      {/* Background images: stacked full-bleed layers with smooth crossfade */}
      {activeSlides.map((slide, index) => {
        const isActive = index === safeCurrent
        return (
          <img
            key={slide.src}
            src={slide.src}
            alt=""
            aria-hidden="true"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => handleImageError(slide.src)}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ease-out motion-reduce:scale-100 motion-reduce:transition-none ${
              isActive ? "scale-105 opacity-100" : "scale-100 opacity-0"
            }`}
          />
        )
      })}

      {/* Dark gradient overlay for readable text */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/75" />

      {/* Previous / Next controls */}
      {slideCount > 1 && (
        <>
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous slide"
            className="absolute left-4 z-10 hidden h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label="Next slide"
            className="absolute right-4 z-10 hidden h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-300">
          Made in Rwanda
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight drop-shadow-sm sm:text-6xl">
          Welcome to Isoko
        </h1>
        <p className="mt-4 text-lg text-slate-100 drop-shadow-sm">
          Fresh, local products from Rwandan makers, delivered to your door.
        </p>
        <a
          href="#products"
          className="mt-8 inline-block rounded-full bg-emerald-500 px-8 py-3 font-semibold text-white shadow-lg transition hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Shop now
        </a>
      </div>

      {/* Slide caption & dots */}
      {slideCount > 0 && (
        <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2.5">
          <p className="rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
            {activeSlides[safeCurrent].alt}
          </p>
          {slideCount > 1 && (
            <div className="flex items-center gap-2">
              {activeSlides.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setCurrent(index)}
                  aria-label={`Show slide ${index + 1}: ${slide.alt}`}
                  aria-current={index === safeCurrent ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all ${
                    index === safeCurrent
                      ? "w-8 bg-white"
                      : "w-2.5 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  )
}
