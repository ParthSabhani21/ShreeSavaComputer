import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { AnimatedCounter } from './AnimatedCounter';
import { siteConfig } from '../config/siteData';

export function About() {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <h2 className="mb-3 md:mb-4 text-3xl sm:text-4xl md:text-5xl" style={{ fontFamily: 'Teko, sans-serif', fontWeight: 600 }}>{siteConfig.about.title}</h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            {siteConfig.about.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1"
          >
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.02, y: -5 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ 
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                scale: { duration: 0.3 },
              }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1739826294194-9e0ceaea136f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmludGVyJTIwb2ZmaWNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjEzMTQ2Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Printer Office Technology"
                className="rounded-2xl shadow-xl w-full h-auto"
              />
              <div className="absolute -bottom-4 sm:-bottom-6 -right-4 sm:-right-6 bg-red-600 text-white p-4 sm:p-6 md:p-8 rounded-xl shadow-xl hidden sm:block">
                <div className="text-2xl sm:text-3xl md:text-4xl mb-1 sm:mb-2">
                  <AnimatedCounter end={siteConfig.statistics[2].value} suffix={siteConfig.statistics[2].suffix} className="text-2xl sm:text-3xl md:text-4xl" />
                </div>
                <p className="text-xs sm:text-sm md:text-base">{siteConfig.statistics[2].label}</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 md:order-2"
          >
            <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base leading-relaxed">
              {siteConfig.about.description}
            </p>
            <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base leading-relaxed">
              {siteConfig.about.mission}
            </p>

            <div className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
              {siteConfig.about.highlights.map((highlight, index) => (
                <motion.div
                  key={highlight}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-2 sm:gap-3"
                >
                  <CheckCircle2 className="text-red-600 flex-shrink-0" size={18} />
                  <span className="text-sm sm:text-base">{highlight}</span>
                </motion.div>
              ))}
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 sm:mt-8">
              {siteConfig.statistics.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-3 sm:p-4 bg-gray-50 rounded-lg"
                >
                  <div className="text-xl sm:text-2xl md:text-3xl text-red-600 mb-1">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} className="text-xl sm:text-2xl md:text-3xl" />
                  </div>
                  <p className="text-gray-600 text-xs sm:text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}