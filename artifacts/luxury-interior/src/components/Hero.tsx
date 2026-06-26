import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroBg from '@assets/generated_images/hero-bg.jpg';

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-zinc-900" id="hero">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 w-full h-full"
      >
        <img 
          src={heroBg} 
          alt="Luxury Interior Living Room" 
          className="w-full h-full object-cover opacity-60"
        />
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="relative h-full container mx-auto px-6 md:px-12 flex flex-col justify-center">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-sans text-primary text-sm md:text-base tracking-[0.3em] uppercase mb-6 flex items-center gap-4">
              <span className="w-12 h-px bg-primary inline-block"></span>
              Welcome to AK Interiors
            </p>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] text-white font-medium mb-8 text-balance"
          >
            Transforming Spaces Into <span className="text-white/80 italic font-light">Timeless</span> Experiences.
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-6 mt-12"
          >
            <a 
              href="#contact" 
              className="group relative px-8 py-4 bg-primary text-primary-foreground font-sans text-xs md:text-sm tracking-[0.2em] uppercase overflow-hidden text-center rounded-sm transition-all hover:bg-primary/90 shadow-lg shadow-primary/20"
            >
              Book Your Design Consultation
            </a>
            <a 
              href="#portfolio" 
              className="px-8 py-4 border border-white/20 text-white font-sans text-xs md:text-sm tracking-[0.2em] uppercase text-center hover:bg-white hover:text-black transition-all duration-500 rounded-sm"
            >
              Explore Projects
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 hidden md:flex"
      >
        <span className="font-sans text-[0.65rem] tracking-[0.3em] uppercase text-white/50 rotate-90 origin-bottom mb-8">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-16 bg-gradient-to-b from-white/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
