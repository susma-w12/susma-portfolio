// app/page.js
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Mail, 
  ExternalLink, 
  Code2, 
  Briefcase, 
  ChevronRight,
  Menu,
  X,
  BookOpen,
  ArrowUpRight
} from "lucide-react";

// Inline SVG components for brand icons
const GithubIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const skills = [
    { 
      category: "Backend & Databases", 
      items: ["Python", "FastAPI", "MySQL", "SQL Queries", "REST APIs"] 
    },
    { 
      category: "Frontend Development", 
      items: ["React", "Next.js", "JavaScript (ES6+)", "Tailwind CSS", "HTML / CSS"] 
    },
    { 
      category: "Languages & Version Control", 
      items: ["Git & GitHub", "Java", "C / C++"] 
    },
  ];

  const projects = [
    {
      title: "Authentic Nepali Recipe Generator",
      type: "Full-Stack Web Application",
      description: "An interactive culinary platform that generates authentic Nepali recipes based on available household ingredients. Features intelligent ingredient validation, traditional spice matching logic, and structured cooking workflows.",
      tags: ["Python", "FastAPI", "React", "MySQL", "REST API"],
      features: [
        "Smart ingredient validation & traditional Nepali recipe search engine.",
        "RESTful FastAPI backend handling recommendation logic & structured meal data.",
        "Responsive React frontend for seamless step-by-step cooking instructions."
      ],
      github: "https://github.com/susma-w12",
    },
    {
      title: "Modern E-Commerce Platform",
      type: "Frontend Application",
      description: "A fully interactive online shopping experience designed with modular React components, featuring dynamic product filtering, real-time cart state management, and a clean, responsive user interface.",
      tags: ["React", "JavaScript (ES6+)", "HTML5", "CSS3"],
      features: [
        "Interactive product catalog with real-time category filtering.",
        "Client-side state management for persistent shopping cart workflows.",
        "Fully responsive layout optimized across mobile and desktop viewports."
      ],
      github: null,
    },
  ];

  return (
    <div className="min-h-screen bg-transparent text-[#31204B] font-sans selection:bg-[#DBC9F9] selection:text-[#31204B] overflow-hidden relative">
      {/* Animated Background - Clean Glow */}
      <div className="fixed inset-0 -z-20 overflow-hidden">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#F8F9FE] via-[#F0EEF9] to-[#E8ECFB]" />
        
        {/* Floating orbs with soft glow */}
        <motion.div
          animate={{ 
            x: [0, 100, -50, 0], 
            y: [0, -80, 40, 0],
            scale: [1, 1.2, 0.9, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-[#DBC9F9]/30 blur-[150px]"
        />
        
        <motion.div
          animate={{ 
            x: [0, -80, 60, 0], 
            y: [0, 60, -30, 0],
            scale: [1, 0.8, 1.1, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-[#A6BAEE]/25 blur-[150px]"
        />
        
        <motion.div
          animate={{ 
            x: [0, 50, -30, 0], 
            y: [0, -40, 20, 0],
            scale: [1, 1.1, 0.95, 1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#BC7EBF]/20 blur-[120px]"
        />
      </div>

      {/* Content wrapper */}
      <div className="relative z-0">
        {/* Navigation */}
        <nav className="fixed top-0 w-full z-50 bg-[#F8F9FE]/80 backdrop-blur-md border-b border-[#31204B]/10">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <a href="#" className="text-lg font-black tracking-widest text-[#384F95]">
              SS<span className="text-[#8E68A9]">.DEV</span>
            </a>

            <div className="hidden md:flex space-x-8 text-sm font-semibold text-[#31204B]/80">
              <a href="#about" className="hover:text-[#8E68A9] transition-colors">About</a>
              <a href="#skills" className="hover:text-[#8E68A9] transition-colors">Skills</a>
              <a href="#projects" className="hover:text-[#8E68A9] transition-colors">Projects</a>
              <a href="#blog" className="hover:text-[#8E68A9] transition-colors">Blog</a>
              <a href="#contact" className="hover:text-[#8E68A9] transition-colors">Contact</a>
            </div>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="md:hidden text-[#31204B] hover:text-[#8E68A9]"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-[#F8F9FE] border-b border-[#31204B]/10 px-6 py-4 flex flex-col space-y-4 text-sm font-semibold text-[#31204B]">
              <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</a>
              <a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
              <a href="#blog" onClick={() => setIsMenuOpen(false)}>Blog</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <motion.section 
          id="about" 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="pt-36 pb-20 px-6 max-w-6xl mx-auto flex flex-col items-start justify-center min-h-[85vh]"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DBC9F9]/50 border border-[#BC7EBF]/30 text-[#31204B] text-xs font-semibold mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#8E68A9] animate-pulse"></span>
            Exploring Modern Web Technologies
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-4xl sm:text-6xl font-black tracking-tight text-[#31204B] mb-4">
            {"Hi, I'm "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8E68A9] via-[#BC7EBF] to-[#384F95]">
              Susma Syangdan
            </span>
            .
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-[#31204B]/80 max-w-2xl mb-8 leading-relaxed font-normal">
            CSIT Student & Aspiring Backend Developer based in Kathmandu, Nepal. Passionate about building robust backend APIs, server logic, and full-stack web applications using FastAPI, Python, and Next.js.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
            <a 
              href="#projects" 
              className="px-6 py-3 rounded-xl bg-[#384F95] text-white font-semibold hover:bg-[#203B6F] shadow-md shadow-[#384F95]/20 transition-all flex items-center gap-2"
            >
              View My Projects <ChevronRight size={18} />
            </a>
            <a 
              href="#blog" 
              className="px-6 py-3 rounded-xl bg-white border border-[#31204B]/15 font-semibold text-[#31204B] hover:bg-[#F0EEF9] shadow-sm transition-all flex items-center gap-2"
            >
              Read My Journey <BookOpen size={16} />
            </a>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex items-center gap-5 mt-12 text-[#31204B]/70">
            <a href="https://github.com/susma-w12" target="_blank" rel="noreferrer" className="hover:text-[#8E68A9] transition-colors p-2 bg-white rounded-lg border border-[#31204B]/10 shadow-sm">
              <GithubIcon size={22} />
            </a>
            <a href="https://linkedin.com/in/susmasyangdan" target="_blank" rel="noreferrer" className="hover:text-[#8E68A9] transition-colors p-2 bg-white rounded-lg border border-[#31204B]/10 shadow-sm">
              <LinkedinIcon size={22} />
            </a>
            <a href="mailto:susmasyangdan117@gmail.com" className="hover:text-[#8E68A9] transition-colors p-2 bg-white rounded-lg border border-[#31204B]/10 shadow-sm">
              <Mail size={22} />
            </a>
          </motion.div>
        </motion.section>

        {/* Skills Section */}
        <motion.section 
          id="skills" 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="py-20 px-6 max-w-6xl mx-auto border-t border-[#31204B]/10"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-10 flex items-center gap-3 text-[#31204B]">
            <Code2 className="text-[#8E68A9]" /> Technical Skills
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {skills.map((group, idx) => (
              <motion.div 
                key={idx} 
                variants={fadeInUp}
                whileHover={{ 
                  y: -8,
                  backgroundColor: "#FFFFFF",
                  borderColor: "#384F95",
                  boxShadow: "0 12px 40px rgba(56, 79, 149, 0.2)"
                }}
                className="bg-white/80 backdrop-blur-sm border border-[#31204B]/10 rounded-2xl p-6 shadow-sm transition-all duration-300"
              >
                <h3 className="text-[#384F95] font-bold mb-4 text-base transition-colors duration-300">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill, sIdx) => (
                    <span 
                      key={sIdx} 
                      className="bg-[#F0EEF9] text-[#31204B] text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#DBC9F9]/60 transition-all duration-300 hover:bg-[#384F95] hover:text-white hover:border-[#384F95] hover:scale-105 hover:shadow-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Projects Section */}
        <motion.section 
          id="projects" 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="py-20 px-6 max-w-6xl mx-auto border-t border-[#31204B]/10"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-10 flex items-center gap-3 text-[#31204B]">
            <Briefcase className="text-[#8E68A9]" /> Projects
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((proj, idx) => (
              <motion.div 
                key={idx} 
                variants={fadeInUp}
                whileHover={{ 
                  y: -8,
                  backgroundColor: "#FFFFFF",
                  borderColor: "#384F95",
                  boxShadow: "0 16px 48px rgba(56, 79, 149, 0.2)"
                }}
                className="bg-white/80 backdrop-blur-md border border-white/40 rounded-2xl p-6 flex flex-col justify-between shadow-sm transition-all duration-300"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-[#8E68A9] uppercase tracking-wider transition-colors duration-300">
                      {proj.type}
                    </span>
                    {proj.github && (
                      <a 
                        href={proj.github} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-[#31204B]/50 hover:text-[#384F95] transition-all duration-300 hover:scale-110 hover:rotate-12"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-[#31204B] mb-3 transition-colors duration-300">
                    {proj.title}
                  </h3>
                  <p className="text-[#31204B]/80 text-sm mb-4 leading-relaxed">{proj.description}</p>
                  
                  <div className="mb-6 space-y-1.5">
                    <span className="text-xs font-bold text-[#384F95] uppercase tracking-wider block mb-2">Key Features</span>
                    {proj.features.map((f, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-[#31204B]/70">
                        <span className="text-[#8E68A9] mt-0.5 transition-colors duration-300">•</span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-[#31204B]/10 transition-colors duration-300">
                  {proj.tags.map((tag, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="text-[11px] font-semibold text-[#203B6F] bg-[#A6BAEE]/30 border border-[#A6BAEE]/50 px-2.5 py-1 rounded-md transition-all duration-300 hover:bg-[#384F95] hover:text-white hover:border-[#384F95] hover:scale-105 hover:shadow-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Blog Section */}
        <motion.section 
          id="blog" 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="py-20 px-6 max-w-6xl mx-auto border-t border-[#31204B]/10"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-10 flex items-center gap-3 text-[#31204B]">
            <BookOpen className="text-[#8E68A9]" /> Behind The Code
          </motion.h2>

          <motion.article 
            variants={fadeInUp}
            whileHover={{ 
              y: -6,
              backgroundColor: "#FFFFFF",
              borderColor: "#384F95",
              boxShadow: "0 12px 40px rgba(56, 79, 149, 0.15)"
            }}
            className="bg-white/90 border border-[#31204B]/10 rounded-2xl p-8 shadow-sm transition-all duration-300 max-w-3xl"
          >
            <div className="flex items-center gap-3 text-xs font-semibold text-[#8E68A9] mb-3">
              <span>Learning Journey</span>
              <span>•</span>
              <span>2 min read</span>
            </div>

            <h3 className="text-2xl font-extrabold text-[#31204B] mb-4 hover:text-[#384F95] transition-colors flex items-center gap-2">
              My Journey Learning Next.js <ArrowUpRight size={20} className="text-[#8E68A9]" />
            </h3>

            <p className="text-[#31204B]/80 text-sm leading-relaxed mb-4">
              {"Stepping into full-stack modern frameworks has been an exciting milestone in my development journey. Coming from backend foundations in FastAPI, Python, and SQL, learning Next.js App Router gave me a deeper perspective on how smooth APIs and interactive frontends seamlessly communicate."}
            </p>

            <p className="text-[#31204B]/80 text-sm leading-relaxed">
              {"Building and deploying this portfolio site using Next.js, Tailwind CSS, and Framer Motion allowed me to put theory into practice. Working through real deployment steps on Vercel reinforced how important clean structure and fast performance are. I look forward to continuing to build scalable backend systems and learning alongside great teams!"}
            </p>
          </motion.article>
        </motion.section>

        {/* Contact Section */}
        <motion.section 
          id="contact" 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="py-20 px-6 max-w-6xl mx-auto border-t border-[#31204B]/10 text-center"
        >
          <h2 className="text-3xl font-extrabold text-[#31204B] mb-4">{"Let's Connect"}</h2>
          <p className="text-[#31204B]/70 max-w-md mx-auto mb-8 text-sm">
            {"Always open to discussing backend engineering, technical projects, or potential collaborations."}
          </p>

          <motion.div 
            whileHover={{ 
              y: -4,
              backgroundColor: "#FFFFFF",
              boxShadow: "0 12px 40px rgba(56, 79, 149, 0.15)",
              borderColor: "#384F95"
            }}
            className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white border border-[#31204B]/10 p-6 rounded-2xl shadow-md transition-all duration-300"
          >
            <a 
              href="mailto:susmasyangdan117@gmail.com" 
              className="flex items-center gap-2 text-[#384F95] hover:text-[#203B6F] font-bold transition-colors"
            >
              <Mail size={18} /> susmasyangdan117@gmail.com
            </a>
            
            <span className="hidden sm:inline text-[#31204B]/20">|</span>

            <a 
              href="https://linkedin.com/in/susmasyangdan" 
              target="_blank"  
              rel="noreferrer" 
              className="flex items-center gap-2 text-[#384F95] hover:text-[#203B6F] font-bold transition-colors"
            >
              <LinkedinIcon size={18} />
            </a>

            <span className="hidden sm:inline text-[#31204B]/20">|</span>

            <span className="text-[#31204B]/70 text-sm font-medium">Kathmandu, Nepal</span>
          </motion.div>
        </motion.section>

        {/* Footer */}
        <footer className="py-8 text-center text-xs text-[#31204B]/50 border-t border-[#31204B]/10">
          © 2026 Susma Syangdan. Built with Next.js & Tailwind CSS.
        </footer>
      </div>
    </div>
  );
}