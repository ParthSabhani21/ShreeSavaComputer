import { motion } from 'motion/react';
import { ImageWithFallback } from './Image/ImageWithFallback';
import { siteConfig } from '../config/siteData';

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-12 sm:py-16 md:py-24 bg-gradient-to-br from-black via-gray-900 to-red-950 text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <h2 className="mb-3 md:mb-4 text-white text-3xl sm:text-4xl md:text-5xl" style={{ fontFamily: 'Teko, sans-serif', fontWeight: 600 }}>{siteConfig.whyChooseUs.title}</h2>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto px-4">
            {siteConfig.whyChooseUs.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12">
          {siteConfig.whyChooseUs.reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/10 backdrop-blur-sm p-5 sm:p-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all cursor-pointer"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="bg-red-600 w-12 h-12 sm:w-14 sm:h-14 rounded-lg flex items-center justify-center mb-3 sm:mb-4"
                >
                  <Icon className="text-white" size={24} />
                </motion.div>
                <h3 className="mb-2 sm:mb-3 text-lg sm:text-xl" style={{ fontFamily: 'Teko, sans-serif', fontWeight: 600 }}>
                  {reason.title}
                </h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1626785774573-4b799315345d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmludGVyJTIwdGVjaG5pY2lhbiUyMHdvcmtpbmd8ZW58MXx8fHwxNzYxMzE0Njc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Printer technician working"
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
              <div className="p-6 sm:p-8 md:p-10">
                <h3 className="text-xl sm:text-2xl md:text-3xl mb-2 sm:mb-3" style={{ fontFamily: 'Teko, sans-serif', fontWeight: 600 }}>
                  Expert Care for Your Printers
                </h3>
                <p className="text-sm sm:text-base text-gray-200">
                  Professional service you can trust
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}