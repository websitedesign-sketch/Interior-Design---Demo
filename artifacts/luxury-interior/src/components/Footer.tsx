import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-zinc-900 text-white pt-24 pb-8 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex flex-col items-start mb-6 group inline-block">
              <span className="font-serif text-3xl tracking-widest uppercase text-white">
                AK<span className="text-primary">.</span>
              </span>
              <span className="font-sans text-xs tracking-[0.2em] uppercase text-white/50 mt-1 group-hover:text-primary transition-colors">
                Interiors
              </span>
            </a>
            <p className="font-sans text-sm font-light text-white/60 leading-relaxed mb-8 max-w-xs">
              Transforming spaces into timeless experiences through intimate luxury and uncompromising craftsmanship.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Follow AK Interiors on Instagram" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="Connect with AK Interiors on LinkedIn" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300">
                <Linkedin size={18} />
              </a>
              <a href="#" aria-label="Follow AK Interiors on Facebook" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300">
                <Facebook size={18} />
              </a>
            </div>
          </div>
          
          {/* Navigation */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-white mb-6">Explore</h4>
            <ul className="space-y-4 font-sans text-sm font-light text-white/60">
              <li><a href="#about" className="hover:text-primary transition-colors">About Aria</a></li>
              <li><a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a></li>
              <li><a href="#process" className="hover:text-primary transition-colors">Our Process</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-white mb-6">Expertise</h4>
            <ul className="space-y-4 font-sans text-sm font-light text-white/60">
              <li>Residential Interiors</li>
              <li>Bespoke Kitchens</li>
              <li>Luxury Villas</li>
              <li>Commercial Spaces</li>
              <li>Space Planning</li>
              <li>Curated Styling</li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-white mb-6">Connect</h4>
            <ul className="space-y-6 font-sans text-sm font-light text-white/60">
              <li className="flex items-start gap-4">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span>Level 4, The Capital, <br/>Bandra Kurla Complex, <br/>Mumbai, India 400051</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={18} className="text-primary shrink-0" />
                <a href="tel:+919999999999" className="hover:text-primary transition-colors">+91 99999 99999</a>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={18} className="text-primary shrink-0" />
                <a href="mailto:studio@akinteriors.in" className="hover:text-primary transition-colors">studio@akinteriors.in</a>
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs tracking-wider text-white/40">
            &copy; {new Date().getFullYear()} AK Interiors. All rights reserved.
          </p>
          <div className="flex gap-6 font-sans text-xs tracking-wider text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
