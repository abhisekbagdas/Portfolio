import React from 'react';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Works from './components/sections/Works';
import Services from './components/sections/Services';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';
import CustomCursor from './components/ui/CustomCursor';
import { motion, useScroll } from 'framer-motion';

function App() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="relative overflow-x-hidden bg-[#fafafa] text-[#1a1a1a] font-sans selection:bg-black selection:text-white">
      {/* Grain overlay */}
      <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.03]"
           style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }} />
      
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 h-0.5 bg-black z-[1000] origin-left"
        style={{ scaleX: scrollYProgress, width: '100%' }}
      />

      <CustomCursor />
      
      <Navbar />
      
      <main>
        <Hero />
        <div className="w-full bg-black text-white py-6 overflow-hidden">
          <div className="animate-marquee whitespace-nowrap flex gap-8 items-center cursor-default hover:[animation-play-state:paused]">
            {[...Array(2)].map((_, i) => (
              <React.Fragment key={i}>
                <span className="text-xl font-display font-medium italic">Web Development</span>
                <span className="text-gray-500">—</span>
                <span className="text-xl font-display font-medium italic">Web Design</span>
                <span className="text-gray-500">—</span>
                <span className="text-xl font-display font-medium italic">Python</span>
                <span className="text-gray-500">—</span>
                <span className="text-xl font-display font-medium italic">Java</span>
                <span className="text-gray-500">—</span>
                <span className="text-xl font-display font-medium italic">JavaScript</span>
                <span className="text-gray-500">—</span>
                <span className="text-xl font-display font-medium italic">UI Branding</span>
                <span className="text-gray-500">—</span>
                <span className="text-xl font-display font-medium italic">MySQL</span>
                <span className="text-gray-500">—</span>
                <span className="text-xl font-display font-medium italic">Oracle SQL Plus</span>
                <span className="text-gray-500">—</span>
              </React.Fragment>
            ))}
          </div>
        </div>
        <About />
        <Works />
        <Services />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
