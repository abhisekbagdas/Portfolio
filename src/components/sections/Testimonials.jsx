import React from 'react';
import Reveal from '../ui/Reveal';

export default function Testimonials() {
  return (
    <section className="py-32 bg-black text-white">
      <div className="px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-16 block">Testimonials</span>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
            <Reveal delay={0.1}>
              <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium leading-tight mb-8">
                "Abhisek is a rare talent who combines technical expertise with creative vision. The website he built for us exceeded all expectations."
              </blockquote>
              <div className="flex items-center gap-4">
                <img src="/Assets/SamirKhati.jpeg" alt="Samir Khati" className="w-14 h-14 rounded-full object-cover" />
                <div>
                  <div className="font-medium"><a href="https://www.facebook.com/samir.pariyar.01232567890" target="_blank" rel="noopener noreferrer" className="hover:underline">Samir Khati</a></div>
                  <div className="text-sm text-gray-500">CEO, Khanikura</div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium leading-tight mb-8">
                "Working with Abhisek was a game-changer. He understood our vision and transformed it into a digital experience that truly resonates."
              </blockquote>
              <div className="flex items-center gap-4">
                <img src="/Assets/SobimShrestha.jpeg" alt="Sobim Shrestha" className="w-14 h-14 rounded-full object-cover" />
                <div>
                  <div className="font-medium"><a href="https://www.facebook.com/sobim.shrestha63" target="_blank" rel="noopener noreferrer" className="hover:underline">Sobim Shrestha</a></div>
                  <div className="text-sm text-gray-500">Founder, IT Chatpat Wala</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
