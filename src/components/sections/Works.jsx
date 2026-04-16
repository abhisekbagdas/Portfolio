import React from 'react';
import Reveal from '../ui/Reveal';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    tech: 'Java • MySQL • Web Design',
    year: '2024',
    image: 'http://static.photos/technology/1024x576/101'
  },
  {
    id: 2,
    title: 'Student Management System',
    tech: 'Python • Oracle SQL Plus',
    year: '2024',
    image: 'http://static.photos/minimal/1024x576/203'
  },
  {
    id: 3,
    title: 'Portfolio Website',
    tech: 'JavaScript • HTML/CSS • UI Branding',
    year: '2023',
    image: 'http://static.photos/workspace/1024x576/305'
  },
  {
    id: 4,
    title: 'Inventory Management',
    tech: 'Java • MySQL • Web Development',
    year: '2023',
    image: 'http://static.photos/fashion/1024x576/407'
  }
];

export default function Works() {
  return (
    <section id="works" className="py-32 bg-gray-50">
      <div className="px-6 lg:px-12 mb-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <Reveal>
              <span className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-6 block">Selected Works</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold">Featured Projects</h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="text-gray-600 max-w-md">
              A selection of my recent projects in web development, application programming, and database solutions.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.1} className="block group cursor-pointer project-card">
              <a href={`/project-detail.html?id=${project.id}`} className="block">
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <img src={project.image} alt={project.title} className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500"></div>
                  <div className="absolute bottom-6 right-6 w-14 h-14 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <ArrowUpRight className="w-6 h-6 text-black" strokeWidth={2} />
                  </div>
                </div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-bold mb-2 group-hover:text-gray-600 transition-colors">{project.title}</h3>
                    <p className="text-gray-500">{project.tech}</p>
                  </div>
                  <span className="text-sm text-gray-400">{project.year}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={0.3} className="mt-16 text-center px-6">
        <a href="/projects/source/project.html"
          className="btn-hover inline-flex items-center gap-2 px-8 py-4 border border-gray-300 rounded-full font-medium text-sm hover:border-gray-400 transition-colors"
          data-text="View All Projects">
          <span>View All Projects</span>
        </a>
      </Reveal>
    </section>
  );
}
