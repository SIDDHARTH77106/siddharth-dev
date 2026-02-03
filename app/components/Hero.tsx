"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Terminal, Cpu } from 'lucide-react';
import { personalInfo } from '../data';
import { Outfit, JetBrains_Mono } from 'next/font/google';

// Fonts
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

const roles = ["Full Stack Developer", "UI/UX Designer", "Problem Solver", "Tech Enthusiast"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      setText(current => 
        isDeleting ? currentRole.substring(0, current.length - 1) : currentRole.substring(0, current.length + 1)
      );

      if (!isDeleting && text === currentRole) setTimeout(() => setIsDeleting(true), 1500);
      else if (isDeleting && text === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, isDeleting ? 50 : 150);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section 
      id="hero" 
      // 👇 MAJOR FIXES HERE:
      // 1. 'min-h-[115vh]': Height badha di taaki overlap content par na ho.
      // 2. 'pb-60': Bottom padding badha di taaki elements saans le sakein.
      className={`min-h-[115vh] flex flex-col justify-center relative overflow-hidden bg-[#030712] pt-32 pb-60 ${outfit.className}`}
    >
      
      {/* --- DYNAMIC TECH BACKGROUND --- */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      
      {/* Floating Code Snippets */}
      <motion.div 
        animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }} 
        transition={{ duration: 5, repeat: Infinity }}
        className={`absolute top-1/4 left-10 text-cyan-900/40 text-4xl font-black select-none ${mono.className}`}
      >
        {"<Code />"}
      </motion.div>
      <motion.div 
        animate={{ y: [0, 20, 0], opacity: [0.3, 0.6, 0.3] }} 
        transition={{ duration: 7, repeat: Infinity }}
        className={`absolute bottom-1/3 right-10 text-purple-900/40 text-6xl font-black select-none ${mono.className}`}
      >
        {"{ }"}
      </motion.div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 relative z-10 w-full grid lg:grid-cols-2 gap-12 items-center">
        
        {/* --- LEFT: TEXT CONTENT --- */}
        <div className="text-center lg:text-left">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded border border-green-500/30 bg-green-500/10 text-green-400 font-mono text-xs tracking-wider">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            SYSTEM ONLINE
          </div>

          <h1 className="text-6xl md:text-8xl font-black text-white leading-tight tracking-tighter mb-6">
            BUILDING <br />
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-purple-500 animate-pulse">
              DIGITAL
              <span className="absolute -inset-0.5 animate-pulse blur opacity-30 bg-cyan-400"></span>
            </span>
          </h1>

          <div className={`text-xl md:text-2xl text-gray-400 mb-8 h-8 flex justify-center lg:justify-start items-center gap-2 ${mono.className}`}>
            <span className="text-cyan-500">{">"}</span>
            <span>I am a {text}</span>
            <span className="w-3 h-6 bg-cyan-500 animate-blink"></span>
          </div>

          <p className="text-gray-400 max-w-lg mx-auto lg:mx-0 text-lg mb-10 leading-relaxed">
            {personalInfo.role} turning ideas into <span className="text-white font-bold underline decoration-cyan-500 underline-offset-4">functional reality</span>. 
            Obsessed with performance, scalability, and clean code.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="#projects" className="group relative px-8 py-4 bg-white text-black font-bold uppercase tracking-wider overflow-hidden hover:bg-cyan-300 transition-colors clip-path-slant">
              <span className="relative z-10 flex items-center gap-2">
                View Projects <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
              </span>
            </a>
            <a 
              href={personalInfo.resume}
              download="Siddharth_Resume.pdf"
              className="px-8 py-4 border border-gray-700 text-white font-bold uppercase tracking-wider hover:bg-white/10 transition-all flex items-center gap-2 justify-center"
            >
              <Download size={18} /> Resume
            </a>
          </div>
        </div>


        {/* --- RIGHT: HERO IMAGE --- */}
        <div className="relative flex justify-center">
          <div className="absolute w-[300px] h-[300px] md:w-[450px] md:h-[450px] border border-dashed border-cyan-500/30 rounded-full animate-spin-slow"></div>
          <div className="absolute w-[280px] h-[280px] md:w-[420px] md:h-[420px] border border-dotted border-purple-500/30 rounded-full animate-reverse-spin"></div>
          
          <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-gray-900 shadow-[0_0_50px_rgba(6,182,212,0.3)] bg-gray-900">
             <Image 
              src="/sid.jpeg"
              alt={personalInfo.name}
              fill
              className="object-cover transition-all duration-500 scale-110" 
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          </div>

          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute bottom-10 -right-4 md:right-10 bg-gray-900 border border-gray-700 p-4 rounded-xl shadow-xl flex items-center gap-3"
          >
            <div className="p-2 bg-green-500/20 rounded-lg text-green-400">
              <Terminal size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold">Current Status</p>
              <p className="text-sm text-white font-bold">Open to Work</p>
            </div>
          </motion.div>
        </div>

      </div>

      {/* --- BOTTOM: SCROLLING MARQUEE --- */}
      {/* 👇 FIX: 'bottom-0' aur 'z-30' ensure karega ye visible rahe */}
      <div className="absolute bottom-0 w-full border-t border-gray-800 bg-black/80 backdrop-blur-md overflow-hidden py-4 z-30 shadow-2xl">
        <motion.div 
          className="flex whitespace-nowrap gap-16"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
        >
          {[...Array(2)].map((_, i) => (
            <React.Fragment key={i}>
              {["REACT", "NEXT.JS", "TAILWIND", "NODE.JS", "MONGODB", "JAVASCRIPT", "GIT", "UI/UX"].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 text-cyan-500/80 font-black text-xl md:text-2xl uppercase tracking-widest">
                  <Cpu size={18} />
                  {item}
                </div>
              ))}
            </React.Fragment>
          ))}
        </motion.div>
      </div>

      <style jsx global>{`
        @keyframes blink { 50% { opacity: 0; } }
        .animate-blink { animation: blink 1s step-end infinite; }
        .animate-spin-slow { animation: spin 20s linear infinite; }
        .animate-reverse-spin { animation: spin 25s linear infinite reverse; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}