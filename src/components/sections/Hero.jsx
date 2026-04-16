import React from 'react';
import { motion } from 'framer-motion';
import ScrambleText from '../ui/ScrambleText';
import Reveal from '../ui/Reveal';

export default function Hero() {
  const titleVariants = {
    hidden: { opacity: 0, y: "100%" },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }
    })
  };

  return (
    <section className="min-h-screen flex flex-col justify-between px-6 lg:px-12 pt-8 pb-12">
      {/* Header (Desktop mainly, acts as a sub-header below nav) */}
      <header className="flex items-center justify-between mb-20 mt-16 md:mt-0 opacity-0 md:opacity-100">
        <div className="font-display font-bold text-xl tracking-tight">
          <ScrambleText text="Abhisek Bagdas" />
        </div>
        <div className="hidden md:block text-sm text-gray-500">Developer & Designer</div>
      </header>

      {/* Main Hero Content */}
      <div className="flex-1 flex flex-col justify-center max-w-6xl mt-16 md:mt-0">
        <div className="overflow-hidden mb-4">
          <motion.h1 
            custom={1} initial="hidden" animate="visible" variants={titleVariants}
            className="font-display text-5xl sm:text-7xl lg:text-9xl font-bold leading-none tracking-tighter"
          >
            Creative
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-4">
          <motion.h1 
            custom={2} initial="hidden" animate="visible" variants={titleVariants}
            className="font-display text-5xl sm:text-7xl lg:text-9xl font-bold leading-none tracking-tighter text-gray-400"
          >
            Developer
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1 
            custom={3} initial="hidden" animate="visible" variants={titleVariants}
            className="font-display text-5xl sm:text-7xl lg:text-9xl font-bold leading-none tracking-tighter"
          >
            Based in <span className="italic font-light">Nepal</span>
          </motion.h1>
        </div>
      </div>

      {/* Hero Footer */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mt-20">
        <div className="max-w-md">
          <Reveal delay={0.4}>
            <p className="text-gray-600 text-lg leading-relaxed">
              I build robust web applications and design elegant user interfaces.
              Specialized in full-stack development with Java, Python, and modern web technologies.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.5} className="flex flex-wrap items-center gap-4">
          <a href="/projects/source/project.html"
            className="btn-hover px-8 py-4 bg-black text-white rounded-full font-medium text-sm hover:bg-gray-800 transition-colors"
            data-text="View Now">
            <span>View Projects</span>
          </a>
          <a href="#contact"
            className="btn-hover px-8 py-4 border border-gray-300 text-black rounded-full font-medium text-sm hover:border-gray-400 transition-colors"
            data-text="Click">
            <span>Let's Talk</span>
          </a>
          <a href="/Assets/CV/Resume Abhisek Bagdas (1).pdf" target="_blank" rel="noopener noreferrer"
            className="btn-hover px-8 py-4 bg-black text-white rounded-full font-medium text-sm hover:bg-gray-800 transition-colors"
            data-text="Grab It">
            <span>Download CV</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
