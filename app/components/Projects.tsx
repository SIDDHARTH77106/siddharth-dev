"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, Layers, Code2, Globe } from 'lucide-react';
import { projects } from '../data';
import { Outfit } from 'next/font/google';

// Font Setup
const outfit = Outfit({ 
  subsets: ['latin'],
  weight: ['300', '400', '600', '700', '900'],
  variable: '--font-outfit',
});

export default function Projects() {
  const [activeId, setActiveId] = useState<number | null>(0);

  return (
    <section 
      id="projects" 
      className={`py-24 bg-[#030712] relative overflow-hidden ${outfit.className}`}
    >
      <div className="max-w-[1400px] mx-auto px-4">
        
        {/* --- HEADER --- */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter">
            Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">Work</span>
          </h2>
          <p className="text-gray-500 mt-4 font-mono text-sm">Explore the digital architecture</p>
        </motion.div>

        {/* --- THE CINEMATIC EXPANDING GALLERY --- */}
        <div className="flex flex-col lg:flex-row h-[800px] lg:h-[600px] gap-2 lg:gap-4 w-full">
          
          {projects.map((project, index) => (
            <motion.div
              key={index}
              layout
              onClick={() => setActiveId(index)}
              onMouseEnter={() => setActiveId(index)}
              className={`relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                activeId === index 
                  ? "flex-[3] lg:flex-[3.5] opacity-100" // Active item bada hoga
                  : "flex-[1] opacity-40 hover:opacity-80" // Inactive items chhote honge
              }`}
            >
              {/* --- BACKGROUND VISUAL (Dynamic Gradients) --- */}
              <div className={`absolute inset-0 bg-gradient-to-br ${
                index % 3 === 0 ? "from-cyan-900 via-gray-900 to-black" :
                index % 3 === 1 ? "from-purple-900 via-gray-900 to-black" :
                "from-blue-900 via-gray-900 to-black"
              }`}></div>
              
              {/* Abstract Noise & Grid Overlay */}
              <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 bg-center"></div>
              <div className="absolute inset-0 bg-black/20 hover:bg-transparent transition-colors duration-500"></div>

              {/* --- VERTICAL TEXT (When Inactive) --- */}
              {activeId !== index && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="lg:-rotate-90 text-2xl font-bold text-gray-400 whitespace-nowrap tracking-widest uppercase">
                    {project.title}
                  </h3>
                </div>
              )}

              {/* --- CONTENT (Only Visible When Active) --- */}
              <AnimatePresence mode="wait">
                {activeId === index && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end bg-gradient-to-t from-black via-black/50 to-transparent"
                  >
                    {/* Top Right Number */}
                    <div className="absolute top-8 right-8 text-6xl md:text-8xl font-black text-white/5 z-0">
                      0{index + 1}
                    </div>

                    <div className="relative z-10">
                      {/* Status Badge */}
                      <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest uppercase bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white">
                        {project.status}
                      </span>

                      {/* Title */}
                      <h3 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-300 text-sm md:text-lg max-w-xl mb-8 line-clamp-3 md:line-clamp-none">
                        {project.description}
                      </p>

                      {/* Tech Stack Icons */}
                      <div className="flex flex-wrap gap-3 mb-8">
                        {project.tech.slice(0, 4).map((t, i) => (
                          <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-gray-900/80 rounded-lg border border-gray-700/50">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                            <span className="text-xs text-gray-300 font-mono">{t}</span>
                          </div>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-4">
                        <a 
                          href={project.demo} 
                          target="_blank"
                          className="px-6 py-3 bg-white text-black font-bold rounded-full flex items-center gap-2 hover:bg-cyan-400 transition-colors"
                        >
                          View Live <Globe size={18} />
                        </a>
                        <a 
                          href={project.link} 
                          target="_blank"
                          className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-full flex items-center gap-2 hover:bg-white hover:text-black transition-colors"
                        >
                          Source Code <Code2 size={18} />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          ))}
          
        </div>

      </div>
    </section>
  );
}