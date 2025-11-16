import { motion } from 'motion/react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteData';

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black text-gray-300">
      <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-8 md:mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-red-600 text-2xl sm:text-3xl mb-3 md:mb-4" style={{ fontFamily: 'Teko, sans-serif', fontWeight: 600 }}>
              {siteConfig.company.name}
            </h3>
            <p className="text-sm leading-relaxed mb-4">
              {siteConfig.company.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-3 md:mb-4 text-lg sm:text-xl" style={{ fontFamily: 'Teko, sans-serif', fontWeight: 600 }}>Quick Links</h4>
            <ul className="space-y-2">
              {siteConfig.navigation.map((link) => (
                <li key={link.id}>
                  <motion.button
                    onClick={() => scrollToSection(link.id)}
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-sm hover:text-red-400 transition-colors cursor-pointer"
                  >
                    {link.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white mb-3 md:mb-4 text-lg sm:text-xl" style={{ fontFamily: 'Teko, sans-serif', fontWeight: 600 }}>Our Services</h4>
            <ul className="space-y-2">
              {siteConfig.footerServices.map((service) => (
                <li key={service} className="text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white mb-3 md:mb-4 text-lg sm:text-xl" style={{ fontFamily: 'Teko, sans-serif', fontWeight: 600 }}>Contact Us</h4>
            <div className="space-y-3">
              <div className="flex gap-3">
                <Phone size={18} className="text-red-400 flex-shrink-0 mt-1" />
                <div className="text-sm">
                  <p>{siteConfig.contact.phone}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail size={18} className="text-red-400 flex-shrink-0 mt-1" />
                <div className="text-sm break-all">
                  <p>{siteConfig.contact.email}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin size={18} className="text-red-400 flex-shrink-0 mt-1" />
                <div className="text-sm">
                  <p>{siteConfig.contact.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6 md:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs sm:text-sm text-center md:text-left">
              © {new Date().getFullYear()} {siteConfig.company.name}. All rights reserved to {siteConfig.company.name}.
            </p>
            <div className="flex gap-4 md:gap-6 text-xs sm:text-sm">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hover:text-red-400 transition-colors cursor-pointer"
              >
                Privacy Policy
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hover:text-red-400 transition-colors cursor-pointer"
              >
                Terms of Service
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}