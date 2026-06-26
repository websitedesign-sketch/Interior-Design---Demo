import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

// Import images
import portfolioVilla from '@assets/generated_images/portfolio-villa.jpg';
import portfolioKitchen from '@assets/generated_images/portfolio-kitchen.jpg';
import portfolioCommercial from '@assets/generated_images/portfolio-commercial.jpg';
import portfolioBedroom from '@assets/generated_images/portfolio-bedroom.jpg';
import portfolioApartment from '@assets/generated_images/portfolio-apartment.jpg';
import portfolioStyling from '@assets/generated_images/portfolio-styling.jpg';

const categories = ["All", "Residential", "Commercial", "Bespoke"];

const projects = [
  {
    id: 1,
    title: "The Alibaug Retreat",
    location: "Alibaug, Maharashtra",
    category: "Residential",
    image: portfolioVilla,
    concept: "A seamless blend of tropical modernism and warm Indian heritage.",
    span: "col-span-1 md:col-span-2 row-span-2"
  },
  {
    id: 2,
    title: "Aura Penthouse",
    location: "Worli, Mumbai",
    category: "Residential",
    image: portfolioApartment,
    concept: "Panoramic ocean views framed by quiet, monochromatic materiality.",
    span: "col-span-1"
  },
  {
    id: 3,
    title: "Culinary Atelier",
    location: "Vasant Vihar, Delhi",
    category: "Bespoke",
    image: portfolioKitchen,
    concept: "Fluted wood and Arabescato marble in a chef's dream kitchen.",
    span: "col-span-1"
  },
  {
    id: 4,
    title: "The Zenith Office",
    location: "Indiranagar, Bengaluru",
    category: "Commercial",
    image: portfolioCommercial,
    concept: "Boutique wealth management firm designed for absolute discretion.",
    span: "col-span-1 md:col-span-2"
  },
  {
    id: 5,
    title: "Ivory Suite",
    location: "Bandra, Mumbai",
    category: "Residential",
    image: portfolioBedroom,
    concept: "A master suite studying the interplay of light and soft textures.",
    span: "col-span-1"
  },
  {
    id: 6,
    title: "Curated Corners",
    location: "Juhu, Mumbai",
    category: "Bespoke",
    image: portfolioStyling,
    concept: "Art selection and styling for a collector's private residence.",
    span: "col-span-1"
  }
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projects.filter(
    (project) => activeCategory === "All" || project.category === activeCategory
  );

  return (
    <section className="py-24 md:py-40 bg-secondary/10" id="portfolio">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <p className="font-sans text-primary text-xs tracking-[0.3em] uppercase mb-4 flex items-center gap-4">
              <span className="w-8 h-px bg-primary inline-block"></span>
              Selected Works
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.1]">
              A curation of our most <br/>
              <span className="italic text-muted-foreground">celebrated</span> spaces.
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap gap-6"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-sans text-xs tracking-[0.15em] uppercase transition-all duration-300 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:h-px after:bg-primary after:transition-all after:duration-300 ${
                  activeCategory === cat 
                    ? 'text-primary after:w-full' 
                    : 'text-muted-foreground hover:text-foreground after:w-0'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 auto-rows-[350px] md:auto-rows-[450px]"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`relative group overflow-hidden bg-card rounded-sm ${project.span}`}
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 md:p-10">
                  <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <p className="font-sans text-[0.65rem] tracking-[0.3em] uppercase text-primary mb-3">
                      {project.location}
                    </p>
                    <h3 className="font-serif text-3xl md:text-4xl text-white mb-2 flex items-center justify-between">
                      {project.title}
                      <span className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 hover:bg-white hover:text-black">
                        <ArrowUpRight size={18} />
                      </span>
                    </h3>
                    <p className="font-sans text-sm font-light text-white/80 line-clamp-2 max-w-md">
                      {project.concept}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="mt-16 text-center">
          <a 
            href="#contact" 
            className="inline-flex items-center gap-4 font-sans text-xs tracking-[0.2em] uppercase text-foreground hover:text-primary transition-colors group"
          >
            <span>View Full Archive</span>
            <span className="w-12 h-px bg-foreground group-hover:bg-primary transition-colors group-hover:w-16"></span>
          </a>
        </div>

      </div>
    </section>
  );
}
