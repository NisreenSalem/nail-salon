import { useEffect, useState } from 'react'
import hero from '../assets/hero.png'
import {
  HeartIcon,
  Sparkle,
  Star,
  Scissors,
  Heart,
} from 'lucide-react'
import { motion } from 'framer-motion'

const Hero = () => {
  const [statValues, setStatValues] = useState([0, 0, 0, 0])
  const [hasAnimated, setHasAnimated] = useState(false)

  const stats = [
    { target: 1000, label: 'Happy Clients' },
    { target: 98, label: 'Satisfaction' },
    { target: 50, label: 'Nail Artists' },
    { target: 5, label: 'Years Experience' },
  ]

  const animateCounter = (index, target) => {
    let start = 0
    const duration = 2000
    const increment = target / (duration / 16)

    const updateCounter = () => {
      start = Math.min(start + increment, target)

      setStatValues((prev) => {
        const newValues = [...prev]
        newValues[index] = Math.floor(start)
        return newValues
      })

      if (start < target) {
        requestAnimationFrame(updateCounter)
      }
    }

    requestAnimationFrame(updateCounter)
  }

  useEffect(() => {
    const heroSection = document.getElementById('home')
    if (!heroSection || hasAnimated) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true)
          stats.forEach((stat, index) =>
            animateCounter(index, stat.target)
          )
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(heroSection)
    return () => observer.disconnect()
  }, [hasAnimated])

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  const floatingIcons = [Scissors, Heart, Star, Sparkle]

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${hero})` }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => {
          const IconComponent = floatingIcons[i % floatingIcons.length]

          return (
            <motion.div
              key={i}
              className="absolute text-pink-300/80"
              style={{
                left: `${20 + i * 15}%`,
                top: `${20 + i * 10}%`,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <IconComponent size={32} />
            </motion.div>
          )
        })}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-pink-400/30">
            <Sparkle className="w-4 h-4 text-pink-300" />
            <span className="text-pink-200 text-sm font-medium">
              Premium Nail Salon & Spa
            </span>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
        >
          <span className="block">Beautiful Nails,</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-rose-400">
            Confident You
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200 mb-10 leading-relaxed"
        >
          Experience luxury nail care with professional artists,
          premium products, and a relaxing atmosphere designed
          just for you.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 text-white font-semibold hover:from-pink-500 hover:to-rose-600 transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            Book Appointment
            <HeartIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>

          <button
            onClick={() => scrollToSection('gallery')}
            className="px-8 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white font-semibold transition-all duration-300"
          >
            View Gallery
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-white mb-1">
                {statValues[index]} +
                {index === 1 && '%'} 
              </div>
              <div className="text-gray-300 text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
