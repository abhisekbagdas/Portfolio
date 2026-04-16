import React, { useState, useEffect } from 'react';
import Reveal from '../ui/Reveal';
import { motion, useScroll, useTransform } from 'framer-motion';

function Counter({ target, duration = 2000 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 30);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);
    return () => clearInterval(timer);
  }, [target, duration]);

  return <span>{count}{count === target ? '+' : ''}</span>;
}

export default function About() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 2000], [0, -100]);

  return (
    <section id="about" className="py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Text */}
          <div className="order-2 lg:order-1">
            <Reveal slide={false}>
              <span className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-6 block">About Me</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-8">
                Building digital solutions with code and creativity
              </h2>
            </Reveal>
            <Reveal delay={0.2} className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                I'm Abhisek Bagdas, a passionate developer and designer specializing in
                web development, application programming, and database management. With expertise
                in Java, Python, and modern web technologies, I create robust and scalable solutions.
              </p>
              <p>
                My approach combines clean code with thoughtful design. Whether it's building
                full-stack applications, designing intuitive interfaces, or optimizing database
                performance, I bring dedication and attention to detail to every project.
              </p>
            </Reveal>

            {/* Stats */}
            <Reveal delay={0.3} className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-gray-200">
              <div>
                <div className="font-display text-4xl font-bold mb-2">
                  <Counter target={3} />
                </div>
                <div className="text-sm text-gray-500">Projects Completed</div>
              </div>
              <div>
                <div className="font-display text-4xl font-bold mb-2">
                  <Counter target={2} />
                </div>
                <div className="text-sm text-gray-500">Happy Clients</div>
              </div>
              <div>
                <div className="font-display text-4xl font-bold mb-2">
                  <Counter target={8} />
                </div>
                <div className="text-sm text-gray-500">Technologies</div>
              </div>
            </Reveal>
          </div>

          {/* Right: Image */}
          <Reveal delay={0.2} className="order-1 lg:order-2 relative">
            <div className="relative overflow-hidden rounded-2xl">
              <img src="/Assets/AbhisekBagdas.jpg" alt="Abhisek Bagdas" className="w-full h-auto object-cover aspect-[4/3]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            {/* Floating card */}
            <motion.div style={{ y }} className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-white">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <div>
                  <div className="font-display font-bold">Available for</div>
                  <div className="text-sm text-gray-500">Freelance work</div>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>

        {/* Skills */}
        <Reveal delay={0.4} className="mt-32">
          <span className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-8 block">Expertise</span>
          <div className="flex flex-wrap gap-4">
            {['Web Design', 'Web Development', 'Python', 'Java', 'JavaScript', 'UI Branding', 'MySQL', 'Oracle SQL Plus', 'HTML/CSS', 'Tailwind CSS', 'Database Design', 'Git & GitHub'].map(skill => (
              <span key={skill} className="skill-tag px-6 py-3 bg-white border border-gray-200 rounded-full text-sm font-medium hover:border-gray-400 transition-colors inline-block cursor-default">
                {skill}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
