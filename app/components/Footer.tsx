"use client";
import React, { useState, useEffect } from 'react';
import { Mail, Phone, Linkedin, Github, ArrowUpRight, MapPin, Clock } from 'lucide-react';
import { personalInfo } from '../data';
import { Outfit } from 'next/font/google';

// Font Setup
const outfit = Outfit({ 
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-outfit',
});

export default function Footer() {
  const [time, setTime] = useState<string>("");

  // Live Clock for Pune Time (IST)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { 
        timeZone: 'Asia/Kolkata', 
        hour: '2-digit', 
        minute: '2-digit' 
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer id="contact" className={`relative bg-[#030712] pt-32 pb-10 overflow-hidden ${outfit.className}`}>
      
      {/* --- BACKGROUND FX --- */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-t from-cyan-900/20 to-transparent blur-[100px] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        {/* --- 1. MASSIVE CTA HEADER --- */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-gray-800 pb-20">
          <div className="max-w-4xl">
            <h2 className="text-6xl md:text-9xl font-black text-white tracking-tighter leading-[0.9] mb-8">
              LET'S WORK <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">
                TOGETHER.
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-xl leading-relaxed">
              Have an idea? Let's turn it into a digital reality. 
              Currently available for freelance projects and open to full-time opportunities.
            </p>
          </div>

          {/* Action Button (Circle) */}
          <a 
            href={`mailto:${personalInfo.email}`}
            className="hidden md:flex group relative w-40 h-40 rounded-full bg-white items-center justify-center transition-transform hover:scale-110 duration-500"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 blur opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
            <div className="relative z-10 text-black font-bold text-lg flex flex-col items-center">
              <span>Email Me</span>
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </a>
        </div>

        {/* --- 2. CONTACT DETAILS GRID --- */}
        <div className="grid md:grid-cols-3 gap-12 mb-20">
          
          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-sm font-mono text-cyan-500 uppercase tracking-widest">Contact Details</h4>
            <a href={`mailto:${personalInfo.email}`} className="block text-2xl text-white font-bold hover:text-cyan-400 transition-colors">
              {personalInfo.email}
            </a>
            <a href={`tel:${personalInfo.phone}`} className="block text-2xl text-white font-bold hover:text-cyan-400 transition-colors">
              +91 97581 22902
            </a>
          </div>

          {/* Location & Time */}
          <div className="space-y-6">
            <h4 className="text-sm font-mono text-cyan-500 uppercase tracking-widest">Location</h4>
            <div className="text-xl text-gray-300 font-medium flex items-center gap-3">
              <MapPin className="text-gray-500" /> Pune, Maharashtra
            </div>
            <div className="text-xl text-gray-300 font-medium flex items-center gap-3">
              <Clock className="text-gray-500" /> {time} IST (Local Time)
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-6">
            <h4 className="text-sm font-mono text-cyan-500 uppercase tracking-widest">Socials</h4>
            <div className="flex gap-4">
              {[
                { icon: Github, link: personalInfo.github, label: "GitHub" },
                { icon: Linkedin, link: personalInfo.linkedin, label: "LinkedIn" },
                { icon: Mail, link: `mailto:${personalInfo.email}`, label: "Email" }
              ].map((social, idx) => (
                <a 
                  key={idx}
                  href={social.link}
                  target="_blank"
                  className="group relative p-4 rounded-2xl bg-gray-900 border border-gray-800 hover:border-cyan-500/50 transition-all overflow-hidden"
                  aria-label={social.label}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <social.icon size={24} className="text-gray-400 group-hover:text-white relative z-10 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* --- 3. FOOTER BOTTOM --- */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-800 pt-8 text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Siddharth Gautam. All Rights Reserved.</p>
          
          <div className="flex gap-8 mt-4 md:mt-0">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>

      </div>
    </footer>
  );
}