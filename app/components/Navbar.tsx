"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, FileText, Menu, X, Download } from 'lucide-react';
import { personalInfo } from '../data';

// Navigation Links
const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Scroll Detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-[#030712]/70 backdrop-blur-xl border-b border-white/10 py-3" 
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
          
          {/* --- LOGO --- */}
          <a href="#hero" className="relative group z-50">
            <span className="text-xl md:text-2xl font-bold text-white tracking-tight">
              Siddharath
              <span className="text-cyan-400 group-hover:text-cyan-300 transition-colors">.Dev</span>
            </span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all group-hover:w-full"></span>
          </a>

          {/* --- DESKTOP NAVIGATION (Floating Tabs) --- */}
          <div className="hidden md:flex items-center gap-1 bg-white/5 backdrop-blur-sm px-2 py-1.5 rounded-full border border-white/5">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors"
              >
                {hoveredIndex === index && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 bg-white/10 rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 font-medium">{link.name}</span>
              </a>
            ))}
          </div>

          {/* --- RIGHT ACTIONS --- */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { icon: Github, href: personalInfo.github },
                { icon: Linkedin, href: personalInfo.linkedin }
              ].map((social, idx) => (
                <a 
                  key={idx}
                  href={social.href} 
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all hover:scale-110"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>

            {/* Premium Resume Button with Shimmer */}
            {/* YAHAN PATH UPDATE KIYA GAYA HAI */}
            <a 
              href="/Siddharth_Resume (1).pdf"
              download="Siddharth_Resume.pdf"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-semibold text-xs overflow-hidden shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all hover:-translate-y-0.5"
            >
              {/* Shimmer Effect */}
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
              
              <FileText size={16} />
              <span>Resume</span>
            </a>
          </div>

          {/* --- MOBILE MENU BUTTON --- */}
          <button 
            className="md:hidden text-white p-2 z-50 relative"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.nav>

      {/* --- MOBILE FULLSCREEN MENU --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-[#030712] flex flex-col justify-center items-center md:hidden"
          >
            {/* Background Decorations */}
            <div className="absolute top-[-20%] right-[-20%] w-[300px] h-[300px] bg-cyan-500/20 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-[-20%] left-[-20%] w-[300px] h-[300px] bg-purple-500/20 rounded-full blur-[100px]"></div>

            <div className="flex flex-col gap-8 text-center relative z-10">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.1 }}
                  className="text-4xl font-bold text-gray-300 hover:text-white hover:text-cyan-400 transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex gap-6 mt-8 justify-center"
              >
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-full text-white"><Github size={24} /></a>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-full text-white"><Linkedin size={24} /></a>
              </motion.div>

              {/* YAHAN BHI PATH UPDATE KIYA GAYA HAI */}
              <motion.a 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                href="/Siddharth_Resume (1).pdf"
                download="Siddharth_Resume.pdf"
                className="mt-4 flex items-center gap-2 text-cyan-400 border border-cyan-500/30 px-6 py-3 rounded-full mx-auto hover:bg-cyan-500/10 transition-colors"
              >
                <Download size={18} /> Download Resume
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
