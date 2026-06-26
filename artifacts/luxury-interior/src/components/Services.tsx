import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { Home, ChefHat, Ruler, Hammer, Building2, Lamp } from 'lucide-react';

const services = [
  {
    icon: <Home size={32} strokeWidth={1} />,
    title: "Residential Interior Design",
    desc: "Complete turnkey solutions for luxury homes, villas, and apartments. From spatial flow to the final cushion."
  },
  {
    icon: <ChefHat size={32} strokeWidth={1} />,
    title: "Bespoke Kitchens",
    desc: "Culinary spaces where cutting-edge functionality meets exquisite materiality and craftsmanship."
  },
  {
    icon: <Ruler size={32} strokeWidth={1} />,
    title: "Space Planning",
    desc: "Optimizing flow, light, and proportions to ensure your space lives exactly as beautifully as it looks."
  },
  {
    icon: <Hammer size={32} strokeWidth={1} />,
    title: "Luxury Renovation",
    desc: "Breathing new life into existing structures with sensitivity, modern luxury, and structural integrity."
  },
  {
    icon: <Building2 size={32} strokeWidth={1} />,
    title: "Commercial Interiors",
    desc: "Boutique offices, hospitality, and retail spaces designed to elevate your brand's physical presence."
  },
  {
    icon: <Lamp size={32} strokeWidth={1} />,
    title: "Curation & Styling",
    desc: "Procurement of fine art, bespoke furniture, and artifacts to give a space its soul and character."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
  }
};

export function Services() {
  return (
    <section className="py-24 md:py-40 bg-zinc-900 text-white" id="services">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row gap-12 md:gap-24 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <p className="font-sans text-primary text-xs tracking-[0.3em] uppercase mb-4 flex items-center gap-4">
              <span className="w-8 h-px bg-primary inline-block"></span>
              Expertise
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1]">
              Crafting environments of <br className="hidden lg:block"/>
              <span className="italic text-white/60">uncommon elegance.</span>
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:w-1/2 md:mt-12"
          >
            <p className="font-sans text-white/70 leading-relaxed font-light">
              We offer comprehensive design services scaled to your needs. Whether orchestrating a ground-up villa build or curating the perfect art collection for a penthouse, our approach remains meticulous, transparent, and entirely dedicated to realizing your vision.
            </p>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10"
        >
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="bg-zinc-900 p-10 md:p-12 hover:bg-zinc-800/80 transition-colors duration-500 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-700 -translate-y-1/2 translate-x-1/2"></div>
              
              <div className="text-primary mb-8 transition-transform duration-500 group-hover:-translate-y-2">
                {service.icon}
              </div>
              <h3 className="font-serif text-2xl mb-4 text-white">
                {service.title}
              </h3>
              <p className="font-sans text-white/60 font-light text-sm leading-relaxed">
                {service.desc}
              </p>
              
              <div className="mt-8 overflow-hidden h-6">
                <span className="font-sans text-xs tracking-widest uppercase text-primary flex items-center gap-2 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  Discover More <span className="w-6 h-px bg-primary inline-block"></span>
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
}
