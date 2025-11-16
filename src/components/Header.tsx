import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { siteConfig } from '../config/siteData';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 bg-white z-50 transition-shadow ${isScrolled ? 'shadow-md' : 'shadow-sm'}`}>
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 md:gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
            <img src={siteConfig.company.logo} alt={`${siteConfig.company.name} Logo`} className="h-10 sm:h-12 md:h-14 w-auto" />
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-red-600 whitespace-nowrap" style={{ fontFamily: 'Teko, sans-serif', fontWeight: 600 }}>
              {siteConfig.company.name}
            </h2>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
            {siteConfig.navigation.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-700 hover:text-red-600 transition-colors cursor-pointer text-lg xl:text-xl"
                style={{ fontFamily: 'Teko, sans-serif', fontWeight: 600 }}
              >
                {item.label}
              </motion.button>
            ))}
            <Button onClick={() => scrollToSection('contact')} className="text-sm xl:text-base">Get Quote</Button>
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="lg:hidden cursor-pointer p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} className="sm:w-7 sm:h-7" /> : <Menu size={24} className="sm:w-7 sm:h-7" />}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-3 pt-4 pb-2">
                {siteConfig.navigation.map((item) => (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    className="text-gray-700 hover:text-red-600 transition-colors text-left cursor-pointer text-lg sm:text-xl"
                    style={{ fontFamily: 'Teko, sans-serif', fontWeight: 600 }}
                  >
                    {item.label}
                  </motion.button>
                ))}
                <Button onClick={() => scrollToSection('contact')} className="w-full">
                  Get Quote
                </Button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}