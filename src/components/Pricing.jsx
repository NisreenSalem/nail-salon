import { motion } from 'framer-motion'
import { Scissors, Sparkles, Star, Heart } from 'lucide-react'

const plans = [
  {
    name: 'Basic',
    price: 25,
    features: ['Classic Manicure', 'Nail Shaping', 'Polish'],
    icon: Scissors,
  },
  {
    name: 'Premium',
    price: 45,
    features: [
      'Gel Manicure',
      'Nail Art Design',
      'Hand Massage',
    ],
    icon: Sparkles,
    popular: true,
  },
  {
    name: 'Luxury',
    price: 70,
    features: [
      'Acrylic Extensions',
      'Custom Nail Art',
      'Spa Treatment',
    ],
    icon: Star,
  },
]

const Pricing = () => {
  const floatingIcons = [Scissors, Heart, Star, Sparkles]

  return (
    <section
      id="pricing"
      className="relative min-h-screen py-20 px-4 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-rose-950 to-rose-900" />

      {/* Floating Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => {
          const Icon = floatingIcons[i % floatingIcons.length]
          return (
            <motion.div
              key={i}
              className="absolute text-pink-300/20"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + i * 10}%`,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 5 + i,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <Icon className="w-8 h-8" />
            </motion.div>
          )
        })}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-rose-400">Pricing</span>
          </h2>

          <p className="text-gray-300 max-w-xl mx-auto">
            Choose the perfect package for your beauty needs
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => {
            const Icon = plan.icon

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className={`relative p-8 rounded-2xl backdrop-blur-md border ${
                  plan.popular
                    ? 'bg-white/10 border-pink-400/40 scale-105'
                    : 'bg-white/5 border-white/10'
                } shadow-xl`}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-sm bg-gradient-to-r from-pink-400 to-rose-500 text-white rounded-full">
                    Most Popular
                  </div>
                )}

                {/* Icon */}
                <div className="mb-4 flex justify-center">
                  <div className="w-14 h-14 rounded-full bg-pink-500/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-pink-300" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-2">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="text-4xl font-bold text-pink-300 mb-6">
                  ${plan.price}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {plan.features.map((f, idx) => (
                    <li
                      key={idx}
                      className="text-gray-300 flex items-center justify-center gap-2"
                    >
                      <Heart className="w-4 h-4 text-pink-400" />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <button className="w-full py-3 rounded-lg bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold hover:from-pink-600 hover:to-rose-600 transition-all">
                  Choose Plan
                </button>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Pricing