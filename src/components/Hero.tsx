import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Printer, CheckCircle2, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './Image/ImageWithFallback';
import { AnimatedCounter } from './AnimatedCounter';
import { siteConfig } from '../config/siteData';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const features = ['24/7 Support for AMC', 'Same-Day Service', 'Certified Technicians'];

  return (
    <section id="home" className="pt-20 sm:pt-24 md:pt-32 pb-12 sm:pb-16 md:pb-24 bg-gradient-to-br from-red-50 via-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6"
            >
              <Printer size={16} className="flex-shrink-0" />
              <span className="text-xs sm:text-sm">Professional Printer Services</span>
            </motion.div>

            <h1 className="mb-4 sm:mb-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight" style={{ fontFamily: 'Teko, sans-serif', fontWeight: 700 }}>
              {siteConfig.hero.title}
            </h1>
            
            <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
              {siteConfig.hero.subtitle}
            </p>

            <div className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
              {features.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-2 sm:gap-3"
                >
                  <CheckCircle2 className="text-red-600 flex-shrink-0" size={18} />
                  <span className="text-sm sm:text-base">{item}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
                <Button 
                  size="lg" 
                  onClick={() => scrollToSection('contact')}
                  className="group cursor-pointer w-full sm:w-auto text-sm sm:text-base"
                >
                  {siteConfig.hero.ctaText}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => scrollToSection('services')}
                  className="cursor-pointer w-full sm:w-auto text-sm sm:text-base"
                >
                  {siteConfig.hero.secondaryCtaText}
                </Button>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative mt-8 md:mt-0"
          >
            <motion.div 
              className="relative rounded-2xl overflow-hidden shadow-2xl"
              whileHover={{ scale: 1.02, y: -5 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ 
                y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                scale: { duration: 0.3 },
              }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwcmludGVyJTIwc2VydmljZXxlbnwxfHx8fDE3NjEzMTQ2Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern Printer Service"
                className="w-full h-auto"
              />
            </motion.div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 bg-white p-4 sm:p-6 rounded-xl shadow-xl hidden sm:block"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="bg-red-100 p-2 sm:p-3 rounded-full">
                  <Printer className="text-red-600" size={20} />
                </div>
                <div>
                  <AnimatedCounter end={siteConfig.statistics[0].value} suffix={siteConfig.statistics[0].suffix} className="text-xl sm:text-2xl" />
                  <p className="text-xs sm:text-sm text-gray-600">{siteConfig.statistics[0].label}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}