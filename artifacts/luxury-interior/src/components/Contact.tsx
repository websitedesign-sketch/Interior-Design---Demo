import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export function Contact() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <section className="py-24 md:py-40 bg-background" id="contact">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-5xl mx-auto bg-card border border-border shadow-2xl p-8 md:p-16 lg:p-24 relative overflow-hidden">
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
          
          <div className="text-center mb-16 relative z-10">
            <p className="font-sans text-primary text-xs tracking-[0.3em] uppercase mb-4 flex items-center justify-center gap-4">
              <span className="w-8 h-px bg-primary inline-block"></span>
              Inquire
              <span className="w-8 h-px bg-primary inline-block"></span>
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Start Your <span className="italic text-muted-foreground">Dream Project</span>
            </h2>
            <p className="font-sans text-muted-foreground max-w-2xl mx-auto font-light">
              We take on a limited number of projects each year to ensure uncompromising quality and personal attention. Share a few details about your vision, and we will be in touch.
            </p>
          </div>

          {formState === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 relative z-10"
            >
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 text-primary">
                <Send size={32} />
              </div>
              <h3 className="font-serif text-3xl text-foreground mb-4">Inquiry Received</h3>
              <p className="font-sans text-muted-foreground">
                Thank you for reaching out. Our design team will review your requirements and contact you within 24 hours to schedule a private consultation.
              </p>
              <button 
                onClick={() => setFormState('idle')}
                className="mt-8 font-sans text-xs tracking-[0.2em] uppercase text-primary border-b border-primary pb-1 hover:text-foreground hover:border-foreground transition-colors"
              >
                Submit another inquiry
              </button>
            </motion.div>
          ) : (
            <motion.form 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              onSubmit={handleSubmit}
              className="space-y-8 relative z-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label htmlFor="name" className="font-sans text-xs tracking-widest uppercase text-foreground/70">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-primary transition-colors font-serif text-lg placeholder:text-muted-foreground/50 placeholder:font-sans placeholder:text-sm placeholder:tracking-normal"
                    placeholder="Enter your name"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="font-sans text-xs tracking-widest uppercase text-foreground/70">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-primary transition-colors font-serif text-lg placeholder:text-muted-foreground/50 placeholder:font-sans placeholder:text-sm placeholder:tracking-normal"
                    placeholder="Enter your email address"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label htmlFor="phone" className="font-sans text-xs tracking-widest uppercase text-foreground/70">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required
                    className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-primary transition-colors font-serif text-lg placeholder:text-muted-foreground/50 placeholder:font-sans placeholder:text-sm placeholder:tracking-normal"
                    placeholder="+91"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="projectType" className="font-sans text-xs tracking-widest uppercase text-foreground/70">Project Type</label>
                  <select 
                    id="projectType" 
                    required
                    defaultValue=""
                    className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-primary transition-colors font-serif text-lg text-foreground appearance-none cursor-pointer"
                  >
                    <option value="" disabled className="font-sans text-sm text-muted-foreground">Select a category</option>
                    <option value="residential">Residential Home</option>
                    <option value="villa">Luxury Villa</option>
                    <option value="apartment">Penthouse / Apartment</option>
                    <option value="kitchen">Bespoke Kitchen</option>
                    <option value="commercial">Commercial / Office</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label htmlFor="budget" className="font-sans text-xs tracking-widest uppercase text-foreground/70">Estimated Budget</label>
                  <select 
                    id="budget" 
                    required
                    defaultValue=""
                    className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-primary transition-colors font-serif text-lg text-foreground appearance-none cursor-pointer"
                  >
                    <option value="" disabled className="font-sans text-sm text-muted-foreground">Select a range</option>
                    <option value="10-25">₹10L – ₹25L</option>
                    <option value="25-50">₹25L – ₹50L</option>
                    <option value="50-100">₹50L – ₹1Cr</option>
                    <option value="100+">₹1Cr+</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="location" className="font-sans text-xs tracking-widest uppercase text-foreground/70">Project Location</label>
                  <input 
                    type="text" 
                    id="location" 
                    required
                    className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-primary transition-colors font-serif text-lg placeholder:text-muted-foreground/50 placeholder:font-sans placeholder:text-sm placeholder:tracking-normal"
                    placeholder="City, State"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="font-sans text-xs tracking-widest uppercase text-foreground/70">Project Details</label>
                <textarea 
                  id="message" 
                  rows={4}
                  required
                  className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-primary transition-colors font-serif text-lg placeholder:text-muted-foreground/50 placeholder:font-sans placeholder:text-sm placeholder:tracking-normal resize-none"
                  placeholder="Tell us about your vision, timeline, and any specific requirements..."
                ></textarea>
              </div>

              <div className="pt-8 text-center">
                <button 
                  type="submit" 
                  disabled={formState === 'submitting'}
                  className="px-12 py-5 bg-primary text-primary-foreground font-sans text-xs tracking-[0.2em] uppercase rounded-sm hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed w-full md:w-auto"
                >
                  {formState === 'submitting' ? 'Submitting...' : 'Request Consultation'}
                </button>
              </div>
            </motion.form>
          )}
        </div>
      </div>
    </section>
  );
}
