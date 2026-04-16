import React, { useState } from 'react';
import Reveal from '../ui/Reveal';
import { Mail, MapPin } from 'lucide-react';

export default function Contact() {
  const [buttonText, setButtonText] = useState('Send Message');

  const handleSubmit = (e) => {
    e.preventDefault();
    setButtonText('Message Sent!');
    setTimeout(() => {
      setButtonText('Send Message');
      e.target.reset();
    }, 3000);
  };

  return (
    <section id="contact" className="py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Info */}
          <div>
            <Reveal>
              <span className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-6 block">Get in Touch</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-8">
                Let's build something amazing together
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-gray-600 text-lg leading-relaxed mb-12">
                Have a project in mind? I'd love to hear about it. Let's discuss how we can turn your ideas into reality.
              </p>
            </Reveal>

            <Reveal delay={0.3} className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#1a1a1a]" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Email</div>
                  <a href="mailto:abhisekbagdas@gmail.com" className="font-medium link-hover">abhisekbagdas@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#1a1a1a]" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Location</div>
                  <span className="font-medium">Nepal</span>
                </div>
              </div>
            </Reveal>

            {/* Social Links */}
            <Reveal delay={0.4} className="mt-12 pt-12 border-t border-gray-200">
              <div className="text-sm text-gray-500 mb-4">Follow me</div>
              <div className="flex gap-6">
                <a href="https://www.facebook.com/abhisekbagdas" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-black transition-colors link-hover">Facebook</a>
                <a href="https://www.linkedin.com/in/abhisek-bagdas-6b4a75326/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-black transition-colors link-hover">LinkedIn</a>
                <a href="https://github.com/abhisekbagdas" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-black transition-colors link-hover">GitHub</a>
                <a href="https://www.instagram.com/abhisekbagdas/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-black transition-colors link-hover">Instagram</a>
              </div>
            </Reveal>
          </div>

          {/* Right: Form */}
          <div className="mt-12 lg:mt-0">
            <Reveal delay={0.5}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input type="text" required
                    className="w-full px-0 py-4 bg-transparent border-0 border-b border-gray-300 focus:border-black focus:ring-0 transition-colors text-lg outline-none"
                    placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input type="email" required
                    className="w-full px-0 py-4 bg-transparent border-0 border-b border-gray-300 focus:border-black focus:ring-0 transition-colors text-lg outline-none"
                    placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea rows="4" required
                    className="w-full px-0 py-4 bg-transparent border-0 border-b border-gray-300 focus:border-black focus:ring-0 transition-colors text-lg resize-none outline-none"
                    placeholder="Tell me about your project..."></textarea>
                </div>
                <button type="submit"
                  className="btn-hover w-full md:w-auto px-12 py-5 bg-black text-white rounded-full font-medium text-sm hover:focus:bg-gray-800 transition-colors"
                  data-text="Send Now!!!">
                  <span>{buttonText}</span>
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
