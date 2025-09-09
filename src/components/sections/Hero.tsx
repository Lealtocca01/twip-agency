'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import AnimatedBackground from '@/components/ui/AnimatedBackground';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center glossy-black overflow-hidden">
      {/* Animated Background with GSAP */}
      <AnimatedBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 sm:space-y-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 text-purple-800 text-sm font-medium"
          >
            <Star className="w-4 h-4 mr-2 fill-current" />
            Agenzia di Marketing Digitale Leader
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight px-2"
          >
            Trasforma la tua{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent shimmer">
              presenza digitale
            </span>
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            in risultati concreti
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-4"
          >
            Aumenta le vendite del 300% con strategie di marketing digitale 
            personalizzate e un team di esperti al tuo fianco
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4"
          >
            <button className="group relative w-full sm:w-auto px-6 sm:px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-base sm:text-lg">
              Inizia Subito
              <ArrowRight className="inline-block ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="w-full sm:w-auto px-6 sm:px-8 py-4 border-2 border-gray-400 text-gray-300 font-semibold rounded-full hover:border-purple-400 hover:text-purple-400 transition-all duration-300 text-base sm:text-lg">
              Guarda i Risultati
            </button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="pt-6 sm:pt-8"
          >
            <p className="text-sm text-gray-400 mb-4">Trusted by 500+ aziende</p>
            <div className="flex justify-center items-center space-x-4 sm:space-x-8 opacity-60 overflow-x-auto px-4">
              {/* Placeholder per loghi clienti */}
              <div className="w-16 h-8 sm:w-24 sm:h-12 bg-gray-700 rounded shimmer flex-shrink-0"></div>
              <div className="w-16 h-8 sm:w-24 sm:h-12 bg-gray-700 rounded shimmer flex-shrink-0"></div>
              <div className="w-16 h-8 sm:w-24 sm:h-12 bg-gray-700 rounded shimmer flex-shrink-0"></div>
              <div className="w-16 h-8 sm:w-24 sm:h-12 bg-gray-700 rounded shimmer flex-shrink-0"></div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-gray-500 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
