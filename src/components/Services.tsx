import { motion } from 'motion/react';
import { Card } from './ui/card';
import { siteConfig } from '../config/siteData';

export function Services() {
  return (
    <section id="services" className="py-12 sm:py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <h2 className="mb-3 md:mb-4 text-3xl sm:text-4xl md:text-5xl" style={{ fontFamily: 'Teko, sans-serif', fontWeight: 600 }}>Our Services</h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Comprehensive printer solutions tailored to your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {siteConfig.services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-5 sm:p-6 h-full hover:shadow-lg transition-all group cursor-pointer">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="bg-red-100 w-12 h-12 sm:w-14 sm:h-14 rounded-lg flex items-center justify-center mb-4"
                  >
                    <Icon className="text-red-600" size={24} />
                  </motion.div>
                  <h3 className="mb-2 sm:mb-3 text-lg sm:text-xl" style={{ fontFamily: 'Teko, sans-serif', fontWeight: 600 }}>
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}