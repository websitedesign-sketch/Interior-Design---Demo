import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    num: "01",
    title: "The Consultation",
    desc: "An intimate dialogue to understand your lifestyle, aesthetic aspirations, and the unique functional needs of your space. We listen closely to the unspoken nuances."
  },
  {
    num: "02",
    title: "Concept & Planning",
    desc: "Translating your vision into a cohesive design narrative. We present mood boards, spatial layouts, and a curated palette of materials tailored specifically for you."
  },
  {
    num: "03",
    title: "3D Visualization",
    desc: "Experience your future space before a single stone is laid. Photorealistic renderings bring the materiality, lighting, and scale to vivid life."
  },
  {
    num: "04",
    title: "Execution & Build",
    desc: "Our trusted artisans and craftsmen take over. We oversee every detail, ensuring the reality matches our uncompromising vision with absolute precision."
  },
  {
    num: "05",
    title: "The Final Reveal",
    desc: "The curation of art, accessories, and soft furnishings. A white-glove handover where every detail is perfected, welcoming you to your new sanctuary."
  }
];

export function Process() {
  return (
    <section className="py-24 md:py-40 bg-background" id="process">
      <div className="container mx-auto px-6 md:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20 md:mb-32"
        >
          <p className="font-sans text-primary text-xs tracking-[0.3em] uppercase mb-4 flex items-center justify-center gap-4">
            <span className="w-8 h-px bg-primary inline-block"></span>
            Our Methodology
            <span className="w-8 h-px bg-primary inline-block"></span>
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
            A Journey of <span className="italic text-muted-foreground">Transformation</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical Line for Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2"></div>

          <div className="space-y-12 md:space-y-0">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <div key={step.num} className="relative flex flex-col md:flex-row items-center md:min-h-[250px]">
                  
                  {/* Timeline Dot (Desktop) */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border border-primary z-10 items-center justify-center shadow-[0_0_15px_rgba(184,144,91,0.3)]">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  </div>

                  {/* Left Side (Empty on even, content on odd) */}
                  <div className={`w-full md:w-1/2 ${isEven ? 'md:pr-24 md:text-right' : 'md:order-2 md:pl-24 md:text-left'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                      className="bg-secondary/10 md:bg-transparent p-8 md:p-0 rounded-sm md:rounded-none border border-border/50 md:border-none"
                    >
                      <div className={`flex flex-col ${isEven ? 'md:items-end' : 'md:items-start'} mb-4`}>
                        <span className="font-serif text-5xl md:text-7xl text-muted/30 font-light leading-none">
                          {step.num}
                        </span>
                        <h3 className="font-serif text-2xl md:text-3xl text-foreground mt-2 md:-mt-6 relative z-10">
                          {step.title}
                        </h3>
                      </div>
                      <p className="font-sans text-muted-foreground leading-relaxed font-light text-sm md:text-base">
                        {step.desc}
                      </p>
                    </motion.div>
                  </div>
                  
                  {/* Right Side (Empty on odd, content on even) */}
                  <div className={`hidden md:block md:w-1/2 ${isEven ? 'md:order-2' : ''}`}></div>
                  
                </div>
              );
            })}
          </div>
        </div>
        
      </div>
    </section>
  );
}
