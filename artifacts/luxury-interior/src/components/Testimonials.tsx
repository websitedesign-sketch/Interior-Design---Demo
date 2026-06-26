import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Priya Mehta",
    project: "Luxury Penthouse, Mumbai",
    quote: "Aria possesses an incredibly rare gift: the ability to listen to what isn't being said. She translated our vague ideas of 'warmth' and 'calm' into a physical reality that takes my breath away every time I walk through the door. It is not just a house; it is our sanctuary."
  },
  {
    id: 2,
    name: "Rahul Singhania",
    project: "Heritage Villa, Delhi",
    quote: "The level of restraint and sophistication AK Interiors brought to our heritage property was astounding. They managed to introduce modern luxury without erasing the soul of the home. The craftsmanship and attention to materiality are completely unmatched."
  },
  {
    id: 3,
    name: "Ananya Gupta",
    project: "Bespoke Kitchen & Dining",
    quote: "Working with Aria was an absolute masterclass in design. Every texture, every light fixture, every edge was considered. Our new kitchen isn't just functional; it's a piece of art that has completely transformed how our family gathers and lives."
  },
  {
    id: 4,
    name: "Vikram Nair",
    project: "Boutique Corporate Office, Bengaluru",
    quote: "We wanted an office that didn't feel like an office, but a private members' club. AK Interiors delivered beyond our wildest expectations. Our clients are consistently blown away by the quiet luxury and cinematic lighting of the space."
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [autoplay]);

  const handleNext = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 md:py-40 bg-secondary/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-background hidden lg:block"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* Header Side */}
          <div className="w-full lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="font-sans text-primary text-xs tracking-[0.3em] uppercase mb-4 flex items-center gap-4">
                <span className="w-8 h-px bg-primary inline-block"></span>
                Client Voices
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8 leading-[1.2]">
                Words from our <br/>
                <span className="italic text-muted-foreground">patrons.</span>
              </h2>
              <p className="font-sans text-muted-foreground font-light mb-12">
                We measure our success not just in the beauty of the spaces we create, but in the profound impact they have on the lives lived within them.
              </p>
              
              <div className="flex gap-4">
                <button 
                  onClick={handlePrev}
                  className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={20} strokeWidth={1.5} />
                </button>
                <button 
                  onClick={handleNext}
                  className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={20} strokeWidth={1.5} />
                </button>
              </div>
            </motion.div>
          </div>
          
          {/* Carousel Side */}
          <div className="w-full lg:w-2/3 lg:pl-16 relative min-h-[300px]">
            <Quote size={120} className="absolute -top-10 -left-6 text-primary/10 -z-10 rotate-180" strokeWidth={1} />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="bg-card p-10 md:p-16 border border-border/50 shadow-xl"
              >
                <p className="font-serif text-2xl md:text-3xl text-foreground leading-relaxed mb-12 relative z-10">
                  "{testimonials[currentIndex].quote}"
                </p>
                
                <div className="flex items-center justify-between border-t border-border pt-6">
                  <div>
                    <h4 className="font-serif text-xl text-foreground">{testimonials[currentIndex].name}</h4>
                    <p className="font-sans text-xs tracking-widest uppercase text-muted-foreground mt-1">
                      {testimonials[currentIndex].project}
                    </p>
                  </div>
                  <div className="hidden md:flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-primary text-lg">★</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Dots */}
            <div className="flex gap-2 mt-8 justify-center lg:justify-start lg:ml-16">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setAutoplay(false);
                    setCurrentIndex(idx);
                  }}
                  className={`h-1 transition-all duration-300 rounded-full ${
                    idx === currentIndex ? 'w-8 bg-primary' : 'w-2 bg-border hover:bg-primary/50'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
            
          </div>
          
        </div>
      </div>
    </section>
  );
}
