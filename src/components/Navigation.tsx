import { Scissors, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('home')}>
            <Scissors className="w-8 h-8 text-amber-400" />
            <span className="text-2xl font-bold text-white">LUXE SALON</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-slate-300 hover:text-amber-400 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="text-slate-300 hover:text-amber-400 transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('gallery')} className="text-slate-300 hover:text-amber-400 transition-colors">
              Gallery
            </button>
            <button onClick={() => scrollToSection('team')} className="text-slate-300 hover:text-amber-400 transition-colors">
              Team
            </button>
            <button onClick={() => scrollToSection('booking')} className="bg-amber-400 text-slate-900 px-6 py-2 rounded-full font-semibold hover:bg-amber-300 transition-colors">
              Book Now
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800">
          <div className="px-4 py-4 space-y-3">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left text-slate-300 hover:text-amber-400 py-2">
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left text-slate-300 hover:text-amber-400 py-2">
              Services
            </button>
            <button onClick={() => scrollToSection('gallery')} className="block w-full text-left text-slate-300 hover:text-amber-400 py-2">
              Gallery
            </button>
            <button onClick={() => scrollToSection('team')} className="block w-full text-left text-slate-300 hover:text-amber-400 py-2">
              Team
            </button>
            <button onClick={() => scrollToSection('booking')} className="block w-full text-left bg-amber-400 text-slate-900 px-6 py-2 rounded-full font-semibold">
              Book Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
