import { motion } from 'framer-motion'
import {
  Sparkles,
  Heart,
  Star,
  Scissors,
} from 'lucide-react'

const Footer = () => {
  const floatingIcons = [Sparkles, Heart, Star, Scissors]

  return (
    <footer className="relative py-16 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-rose-900 to-rose-950" />

      {/* Floating Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => {
          const Icon = floatingIcons[i % floatingIcons.length]
          return (
            <motion.div
              key={i}
              className="absolute text-pink-300/20"
              style={{
                left: `${10 + i * 18}%`,
                top: `${20 + i * 12}%`,
              }}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 6 + i,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <Icon className="w-6 h-6" />
            </motion.div>
          )
        })}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Logo / Brand */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="flex justify-center items-center gap-2 mb-3">
            <Sparkles className="text-pink-300 w-6 h-6" />
            <h3 className="text-2xl font-bold text-white">
              Nail Studio
            </h3>
          </div>

          <p className="text-gray-300 max-w-md mx-auto">
            Bringing beauty, elegance, and confidence to your fingertips ✨
          </p>
        </motion.div>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-6 mb-10 text-gray-300"
        >
          {['Home', 'Services', 'Gallery', 'Pricing', 'About', 'Contact'].map(
            (link, i) => (
              <a
                key={i}
                href={`#${link.toLowerCase()}`}
                className="hover:text-white transition-colors duration-300"
              >
                {link}
              </a>
            )
          )}
        </motion.div>

        {/* Divider */}
        <div className="h-px bg-white/20 mb-6" />

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 text-sm"
        >
          © {new Date().getFullYear()} Nail Studio. All rights reserved.
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer