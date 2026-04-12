"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Code2, GraduationCap, User, Target, Briefcase, Zap } from 'lucide-react';
import { personalInfo, education, skills } from '../data';
import { fadeInUp, staggerContainer } from '../utils/animations';
import { Outfit } from 'next/font/google';

const outfit = Outfit({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-outfit',
});

export default function About() {
  return (
    <section 
      id="about" 
      className={`relative z-20 overflow-hidden pt-52 pb-24 -mt-10 ${outfit.className}`}
    >
      
      {/* --- BACKGROUND BLEND --- */}
      <div className="absolute inset-0 bg-[#030712]"></div>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-[#03071200] via-[#030712]/80 to-[#030712] z-10 transform rotate-180 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 relative z-20">
        
        {/* --- 1. HEADER --- */}
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className="flex flex-col items-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-900/10 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6">
            <User size={14} /> Professional Ethos
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center">
              Driven by <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Impact</span>
          </h2>
        </motion.div>


        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-start">
          
          {/* --- LEFT: PROFESSIONAL BIO --- */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="bg-gray-900/40 backdrop-blur-md border border-gray-800 p-8 rounded-3xl relative overflow-hidden group hover:border-cyan-500/30 transition-colors"
          >
            {/* Decoration Glow */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-cyan-500/10 transition-colors"></div>

            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Target className="text-blue-500" size={24} /> The Objective
            </h3>
            
            <div className="prose prose-invert text-gray-300 text-lg leading-relaxed mb-8 font-light">
              <p>
                I am a disciplined developer focused on building scalable web and mobile applications. My transition from Electronics to Full-Stack Development has equipped me with a strong analytical foundation for solving complex problems.
              </p>
              <p className="mt-6 border-l-4 border-blue-500/50 pl-6 italic text-gray-400">
                "I am seeking an opportunity to work on real-world projects where I can leverage my technical skills to deliver high-quality, pixel-perfect solutions."
              </p>
            </div>

            {/* Practical Stats */}
            <div className="grid grid-cols-2 gap-6 border-t border-gray-800 pt-8">
              <div>
                <span className="block text-2xl font-bold text-white flex items-center gap-2">
                  <Zap size={20} className="text-yellow-400" /> Focus
                </span>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Responsive UI</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-white">Goal</span>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Full-Stack Growth</span>
              </div>
            </div>
          </motion.div>


          {/* --- RIGHT: EXPERIENCE & SKILLS --- */}
          <div className="flex flex-col gap-6">
            
            {/* 1. Experience Block */}
            <motion.div 
               initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
               className="bg-gray-900/40 backdrop-blur-md border border-gray-800 p-8 rounded-3xl relative overflow-hidden"
            >
               <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <Briefcase className="text-green-400" size={20} /> Experience
              </h3>
              
              <div className="relative pl-6 border-l-2 border-gray-800 space-y-8">
                
                {/* Internship 1: dwi4u.com */}
                <div className="relative group">
                   <div className="absolute -left-[31px] top-1.5 w-4 h-4 border-2 border-[#030712] rounded-full bg-green-500"></div>
                   <h4 className="text-white font-bold text-lg">Frontend Developer Intern</h4>
                   
                   <div className="flex justify-between items-center mb-3 mt-1">
                     <p className="text-cyan-400 text-sm font-mono">dwi4u.com</p>
                     <span className="text-xs font-mono text-gray-400 bg-gray-800/50 px-2 py-1 rounded border border-gray-700/50">
                       2025 - 2026
                     </span>
                   </div>
                   
                   <p className="text-gray-400 text-base leading-relaxed">
                     Developed responsive UI using React.js and Tailwind CSS, and converted Figma designs into reusable components. Integrated frontend with REST APIs for seamless data flow.
                   </p>
                </div>

                {/* Internship 2: Alarth Green */}
                <div className="relative group">
                   <div className="absolute -left-[31px] top-1.5 w-4 h-4 border-2 border-[#030712] rounded-full bg-green-500"></div>
                   <h4 className="text-white font-bold text-lg">Front-end Developer intern</h4> {/* Aap yahan apna exact role daal sakte hain */}
                   
                   <div className="flex justify-between items-center mb-3 mt-1">
                     <p className="text-cyan-400 text-sm font-mono">Alarth Green</p>
                     <span className="text-xs font-mono text-gray-400 bg-gray-800/50 px-2 py-1 rounded border border-gray-700/50">
                       2026 {/* Aap yahan apna exact date/year daal sakte hain */}
                     </span>
                   </div>
                   
                   <p className="text-gray-400 text-base leading-relaxed">
                     Contributed to the development of web applications and optimized system performance. Worked on creating user-friendly interfaces and managing project features.
                   </p>
                </div>

              </div>
            </motion.div>

            {/* 2. Education Block */}
            <motion.div 
               initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
               className="bg-gray-900/40 backdrop-blur-md border border-gray-800 p-8 rounded-3xl"
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <GraduationCap className="text-purple-400" size={20} /> Education
              </h3>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-base font-bold text-white">B.Tech in Electronics Engineering</h4>
                  <p className="text-sm text-gray-400 mt-1">Gurukul Kangri Vishwavidyalaya</p>
                </div>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/30 px-3 py-1.5 rounded border border-cyan-900/50">
                  Completed 2025
                </span>
              </div>
            </motion.div>

            {/* 3. Core Stack */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="bg-gray-900/40 backdrop-blur-md border border-gray-800 p-8 rounded-3xl"
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <Code2 className="text-cyan-400" size={20} /> Technical Arsenal
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {[
                  "React.js",
                  "React Native",
                  "Tailwind CSS",
                  "JavaScript (ES6+)",
                  "Node.js",
                  "Express.js",
                  "MongoDB",
                  "MySQL",
                  "REST APIs",
                  "C++",
                  "Java",
                  "Git & GitHub",
                  "Postman",
                  "AWS (Basics)"
                ].map((item, i) => (
                  <span 
                    key={i} 
                    className="px-4 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs font-bold text-gray-300 hover:text-white hover:border-cyan-500/50 transition-colors uppercase tracking-wide cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
