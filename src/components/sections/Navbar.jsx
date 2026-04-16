import React, { useState, useEffect } from 'react';
import ScrambleText from '../ui/ScrambleText';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 100) {
        if (currentScrollY > lastScrollY) {
          setIsHidden(true);
        } else {
          setIsHidden(false);
        }
      } else {
        setIsHidden(true); // Assuming hidden when at top? No, original says adding 'nav-hidden' when < 100
        // Wait, original:
        // if > 100: if scrolling down hide, else show.
        // else: hide
      }
      
      if (currentScrollY === 0) setIsHidden(false); // Make sure it's visible at very top
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-transform duration-500 ${isHidden && lastScrollY > 0 ? '-translate-y-full' : 'translate-y-0'}`}>
        <div className="w-full px-6 lg:px-12 py-4 backdrop-blur-md bg-white/70 border-b border-gray-200/50">
          <div className="flex items-center justify-between">
            <a href="#" className="font-display font-bold text-xl tracking-tight">
              <ScrambleText text="Abhisek Bagdas" />
            </a>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-sm font-medium text-gray-600 hover:text-black transition-colors link-hover">About</a>
              <a href="/projects/source/project.html" className="text-sm font-medium text-gray-600 hover:text-black transition-colors link-hover">Projects</a>
              <a href="#contact" className="text-sm font-medium text-gray-600 hover:text-black transition-colors link-hover">Contact</a>
              
              {/* CV Download Button */}
              <a 
                href="/Assets/CV/Resume Abhisek Bagdas (1).pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium px-4 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-colors"
              >
                Download CV
              </a>
            </div>

            <button 
              className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 z-50 relative"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className={`w-6 h-0.5 bg-black transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-[4px]' : ''}`}></span>
              <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-[4px]' : ''}`}></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 bg-white z-40 flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isMobileMenuOpen ? 'clip-circle-open' : 'clip-circle-closed'}`}
        style={{
          clipPath: isMobileMenuOpen 
            ? 'circle(150% at calc(100% - 40px) 40px)' 
            : 'circle(0% at calc(100% - 40px) 40px)'
        }}
      >
        <div className="text-center flex flex-col gap-6">
          <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block text-4xl font-display font-bold">About</a>
          <a href="/projects/source/project.html" onClick={() => setIsMobileMenuOpen(false)} className="block text-4xl font-display font-bold">Projects</a>
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block text-4xl font-display font-bold">Contact</a>
          <a href="/Assets/CV/Resume Abhisek Bagdas (1).pdf" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="block text-2xl mt-4 px-6 py-3 bg-black text-white rounded-full font-display">
            Download CV
          </a>
        </div>
      </div>
    </>
  );
}
