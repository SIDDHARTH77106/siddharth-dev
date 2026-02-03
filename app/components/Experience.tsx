"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, CalendarClock } from 'lucide-react';
import { experience } from '../data';
import { Outfit } from 'next/font/google';

// Font Setup
const outfit = Outfit({ 
  subsets: ['latin'],
  weight: ['300', '400', '600', '700', '900'],
  variable: '--font-outfit',
});

export default function Experience() {
  return (
    <section 
      id="experience" 
      className={`py-32 px-4 bg-[#030712] relative overflow-hidden ${outfit.className}`}
    >
      {/* --- BACKGROUND TEXTURE --- */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* --- HEADER --- */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4">
            Career <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Arc.</span>
          </h2>
          <div className="h-1 w-20 bg-gray-800 rounded-full"></div>
        </motion.div>

        {/* --- EXPERIENCE LIST --- */}
        <div className="flex flex-col">
          {experience.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative border-t border-gray-800 py-12 md:py-16 hover:bg-white/[0.02] transition-colors duration-500"
            >
              <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start">
                
                {/* --- LEFT: DYNAMIC YEAR (The Wow Factor) --- */}
                <div className="md:col-span-3 lg:col-span-3 relative">
                  <h3 
                    className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-gray-800 to-gray-950 stroke-text group-hover:text-white/10 transition-all duration-500 select-none"
                    style={{ WebkitTextStroke: "1px rgba(255,255,255,0.1)" }}
                  >
                    {exp.period.split('-')[0]} {/* Sirf Start Year dikhayenge bada karke */}
                  </h3>
                  <div className="absolute top-2 left-2 flex items-center gap-2 text-cyan-400 font-mono text-sm bg-cyan-950/30 px-3 py-1 rounded-full border border-cyan-500/20 backdrop-blur-md">
                    <CalendarClock size={14} />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* --- RIGHT: DETAILS --- */}
                <div className="md:col-span-9 lg:col-span-9">
                  
                  {/* Role & Company Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h4 className="text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {exp.role}
                      </h4>
                      <p className="text-xl text-gray-400 mt-1 font-light flex items-center gap-2">
                        <Briefcase size={18} className="text-gray-500" />
                        {exp.company}
                      </p>
                    </div>
                    
                    {/* Location Badge */}
                    <div className="flex items-center gap-2 text-gray-500 text-sm font-mono border border-gray-800 px-4 py-2 rounded-lg group-hover:border-gray-600 transition-colors">
                      <MapPin size={16} />
                      {exp.location}
                    </div>
                  </div>

                  {/* Bullet Points with Custom Markers */}
                  <ul className="grid gap-3">
                    {exp.description.map((point, idx) => (
                      <li key={idx} className="flex gap-4 text-gray-400 text-lg leading-relaxed group-hover:text-gray-300 transition-colors">
                        <span className="mt-2.5 w-2 h-2 rounded-full bg-gray-700 group-hover:bg-cyan-400 group-hover:shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-all duration-300 flex-shrink-0"></span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* Type Tag (Full Time/Internship) */}
                  <div className="mt-8">
                    <span className="inline-block px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gray-400 bg-gray-900 rounded-md border border-gray-800 group-hover:border-cyan-500/30 group-hover:text-cyan-200 transition-all">
                      {exp.type}
                    </span>
                  </div>

                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-gray-800"></div>
      </div>
    </section>
  );
}