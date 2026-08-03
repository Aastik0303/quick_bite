import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import backgroundFoodVideo from '../assets/background-food.mp4'

export default function HeroSection() {
  return (
    <section className="relative min-h-[560px] overflow-hidden bg-dark-900 sm:min-h-[640px]">
      <video
        src={backgroundFoodVideo}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-105 object-cover brightness-[0.72] contrast-[1.14] saturate-[1.12]"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />

      <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-center px-4 py-14 sm:min-h-[640px] sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <div className="space-y-8 animate-slide-up">
            <h1 className="text-balance text-4xl font-extrabold leading-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
              Delicious Food <br />
              <span className="text-primary-300">Delivered Fast</span> <br />
              To Your Door
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-white/90 drop-shadow sm:text-lg">
              Discover the best restaurants in your area and get your favorite meals delivered in minutes. Fresh, hot, and exactly how you like it.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/restaurants" className="btn-primary inline-flex items-center gap-2 text-lg">
                Order Now <FaArrowRight />
              </Link>
              <Link to="/restaurants" className="inline-flex items-center gap-2 rounded-xl border-2 border-white/70 bg-white/10 px-6 py-2.5 text-lg font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20">
                Explore Menu
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-sm font-medium text-white/85">
              <span>Local restaurants</span>
              <span className="h-1 w-1 rounded-full bg-white/60" />
              <span>Fast delivery</span>
              <span className="h-1 w-1 rounded-full bg-white/60" />
              <span>Fresh meals</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
