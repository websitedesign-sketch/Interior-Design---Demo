import React from 'react';
import { motion } from 'framer-motion';
import portraitAria from '@assets/generated_images/portrait-aria.jpg';

export function About() {
  return (
    <section className="py-24 md:py-40 bg-background overflow-hidden" id="about">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="aspect-[3/4] relative overflow-hidden rounded-sm group">
              <img 
                src={portraitAria} 
                alt="Aria Kapoor - Principal Designer" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 border border-primary/20 m-6 mix-blend-overlay"></div>
            </div>
            
            {/* Floating stat card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-8 -right-8 md:-right-12 bg-card p-8 shadow-xl border border-border/50 max-w-[240px]"
            >
              <p className="font-serif text-5xl text-primary mb-2">15+</p>
              <p className="font-sans text-xs tracking-widest uppercase text-muted-foreground leading-relaxed">Years crafting bespoke luxury spaces across India.</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <div className="lg:pl-8 mt-12 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="font-sans text-primary text-xs tracking-[0.3em] uppercase mb-4 flex items-center gap-4">
                <span className="w-8 h-px bg-primary inline-block"></span>
                The Visionary
              </p>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-8 leading-[1.2]">
                Designing spaces that speak in <span className="italic text-muted-foreground">whispers</span>, not shouts.
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 text-muted-foreground font-sans text-base md:text-lg font-light leading-relaxed"
            >
              <p>
                Led by principal designer Aria Kapoor, AK Interiors is a boutique interior architecture studio specializing in high-end residential and commercial spaces. For over a decade, we have been crafting environments for India's most discerning clientele in Mumbai, Delhi, and Bengaluru.
              </p>
              <p>
                Our philosophy is rooted in "intimate luxury." We believe a space should not feel like a sterile showroom, but a deeply personal sanctuary. We blend the warmth of natural materials—travertine, aged brass, open-grain timber—with precise, minimalist detailing to create homes that feel inherently gathered over time.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-12 flex flex-col sm:flex-row gap-8 sm:gap-16 pt-8 border-t border-border"
            >
              <div>
                <p className="font-serif text-3xl text-foreground mb-1">200+</p>
                <p className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground">Projects Delivered</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-foreground mb-1">3</p>
                <p className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground">Major Cities</p>
              </div>
              <div>
                <img src="https://upload.wikimedia.org/wikipedia/commons/4/48/Signature_example.svg" alt="Aria Kapoor Signature" className="h-10 opacity-60 filter invert dark:invert-0" style={{ filter: 'brightness(0) opacity(0.6)'}} />
                <p className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground mt-2">Aria Kapoor, Founder</p>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
