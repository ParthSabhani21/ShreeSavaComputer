import logo from 'figma:asset/863f8a3485e064c8b2ba6a3870a18d9bb86d6a7d.png';
import { Mail, Phone, MapPin, Printer, Wrench, Settings, Clock, Shield, Award, Users, HeadphonesIcon, BadgeCheck } from 'lucide-react';

// All site configuration in one place
export const siteConfig = {
  // Company Information
  company: {
    name: 'ShreeSavaComputer',
    tagline: 'Empowering Your Print Solutions',
    logo: logo,
    description: 'Your trusted partner for all printer servicing needs. Quality service, competitive pricing, and customer satisfaction guaranteed.',
  },

  // Contact Details
  contact: {
    phone: '+91 9925077569',
    email: 'shreesava08@gmail.com',
    location: 'On site (For now only in Ahmedabad)',
  },

  // Navigation Menu
  navigation: [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'About', id: 'about' },
    { label: 'Why Us', id: 'why-us' },
    { label: 'Contact', id: 'contact' },
  ],

  // Hero Section
  hero: {
    title: 'Professional Printer Service & Repair Solutions',
    subtitle: 'Expert printer maintenance, repair, and installation services for businesses and individuals across Ahmedabad.',
    ctaText: 'Get Free Quote',
    secondaryCtaText: 'Our Services',
  },

  // Services
  services: [
    {
      title: 'Printer Repair & Maintenance',
      description: 'Expert repair services for all printer brands including HP, Canon, Epson, Brother, and more. Quick diagnosis and efficient repairs.',
      icon: Wrench,
    },
    {
      title: 'Installation & Setup',
      description: 'Professional installation and configuration of printers, ensuring optimal performance and seamless integration with your systems.',
      icon: Settings,
    },
    {
      title: 'Spare Parts Supply',
      description: 'Genuine spare parts and components for all major printer brands. Quality assured parts at competitive prices.',
      icon: Printer,
    },
    {
      title: 'Cartridge Refilling',
      description: 'Eco-friendly and cost-effective cartridge refilling services. Maintain print quality while reducing costs.',
      icon: Printer,
    },
    {
      title: 'AMC Services',
      description: 'Comprehensive Annual Maintenance Contracts with priority support, regular maintenance, and emergency services.',
      icon: Shield,
    },
    {
      title: 'On-Site Support',
      description: 'Convenient on-site support across Ahmedabad. Our technicians come to your location for repairs and maintenance.',
      icon: Users,
    },
  ],

  // About Section
  about: {
    title: 'About Us',
    subtitle: 'Your Trusted Printer Service Partner',
    description: 'ShreeSavaComputer has been serving businesses and individuals in Ahmedabad with top-quality printer servicing solutions. Our team of certified technicians brings years of experience in handling all types of printer issues, from simple repairs to complex installations.',
    mission: 'Our mission is to provide reliable, affordable, and efficient printer services that keep your business running smoothly.',
    highlights: [
      'Certified and experienced technicians',
      'Support for all major printer brands',
      'Genuine spare parts guarantee',
      'Transparent pricing with no hidden costs',
    ],
  },

  // Statistics
  statistics: [
    { value: 500, label: 'Happy Customers', suffix: '+' },
    { value: 1500, label: 'Repairs Completed', suffix: '+' },
    { value: 5, label: 'Years Experience', suffix: '+' },
    { value: 98, label: 'Success Rate', suffix: '%' },
  ],

  // Why Choose Us
  whyChooseUs: {
    title: 'Why Us?',
    subtitle: 'What Makes Us Stand Out',
    reasons: [
      {
        icon: Clock,
        title: 'Quick Response Time',
        description: 'Same-day service available for urgent repairs. We understand the importance of minimal downtime for your business.',
      },
      {
        icon: Award,
        title: 'Expert Technicians',
        description: 'Our certified technicians have extensive experience with all major printer brands and models.',
      },
      {
        icon: Shield,
        title: 'Quality Guarantee',
        description: 'We use only genuine spare parts and provide warranty on all our repair services.',
      },
      {
        icon: Users,
        title: 'Customer Focused',
        description: 'Dedicated customer support and personalized service tailored to your specific needs.',
      },
      {
        icon: HeadphonesIcon,
        title: '24/7 Support for AMC',
        description: 'Round-the-clock emergency support for our Annual Maintenance Contract customers.',
      },
      {
        icon: BadgeCheck,
        title: 'Transparent Pricing',
        description: 'No hidden charges. Get detailed quotations before any service work begins.',
      },
    ],
  },

  // Footer Links
  footerServices: [
    'Printer Repair',
    'Maintenance Services',
    'Installation & Setup',
    'Spare Parts Supply',
    'Cartridge Refilling',
    'AMC Services',
  ],

  // Form Labels
  contactForm: {
    title: 'Get In Touch',
    subtitle: 'Have a question or need assistance? We\'re here to help. Reach out to us today!',
    formTitle: 'Send Us Your Feedback',
    nameLabel: 'Full Name',
    emailLabel: 'Email Address',
    phoneLabel: 'Phone Number',
    feedbackLabel: 'Your Message / Feedback',
    submitButton: 'Send Message',
    successMessage: 'Thank you for your feedback! We will get back to you soon.',
    errorMessage: 'Failed to send feedback. Please try again.',
  },
};