import React from 'react';

export default function Footer() {
  return (
    <footer className="py-12 px-6 lg:px-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="font-display font-bold text-xl">Abhisek Bagdas</div>
        <div className="text-sm text-gray-500">© 2024 Abhisek Bagdas. All rights reserved.</div>
        <div className="flex items-center gap-6">
          <a href="#" className="text-sm text-gray-500 hover:text-black transition-colors link-hover">Privacy</a>
          <a href="#" className="text-sm text-gray-500 hover:text-black transition-colors link-hover">Terms</a>
        </div>
      </div>
    </footer>
  );
}
