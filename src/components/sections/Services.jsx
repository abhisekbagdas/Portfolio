import React from 'react';
import Reveal from '../ui/Reveal';
import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    id: '01',
    title: 'Web Development',
    desc: 'Building responsive and dynamic websites using HTML, CSS, JavaScript, and modern frameworks like Tailwind CSS.'
  },
  {
    id: '02',
    title: 'Application Development',
    desc: 'Creating robust desktop and web applications using Java and Python with optimized performance.'
  },
  {
    id: '03',
    title: 'Database Solutions',
    desc: 'Designing and managing efficient database systems using MySQL and Oracle SQL Plus for optimal data handling.'
  },
  {
    id: '04',
    title: 'UI Branding',
    desc: 'Creating cohesive visual identities and user interfaces that strengthen brand recognition and user engagement.'
  }
];

export default function Services() {
  return (
    <section className="py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <span className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-16 block">Services</span>
        </Reveal>

        <div className="space-y-0">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.1}>
              <div className={`group py-8 border-t border-gray-200 cursor-pointer ${index === services.length - 1 ? 'border-b' : ''}`}>
                <div className="flex items-start justify-between gap-8">
                  <div className="flex items-start gap-8">
                    <span className="font-display text-sm text-gray-400 pt-2">{service.id}</span>
                    <div>
                      <h3 className="font-display text-3xl sm:text-4xl font-bold mb-2 group-hover:text-gray-600 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-500 max-w-xl">{service.desc}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-8 h-8 transform group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform text-[#1a1a1a]" strokeWidth={1.5} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
