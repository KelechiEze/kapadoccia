
import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { gsap } from 'gsap';

interface HeaderProps {
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme = 'dark', onToggleTheme }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = ['Experience', 'Menu', 'Gallery', 'Reservations'];

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      gsap.fromTo('.mobile-nav-link', 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power3.out' }
      );
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between backdrop-blur-md bg-white/10 dark:bg-black/10 border-b border-black/5 dark:border-white/5 transition-colors duration-500">
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <div className="w-10 h-10 border border-accent-gold rounded-full flex items-center justify-center font-accent text-accent-gold">
            K
          </div>
          <span className="font-accent text-xl tracking-widest hidden sm:block text-[#0d0d0d] dark:text-white uppercase">KAPADOCCIA</span>
        </div>
        
        <nav className="hidden md:flex gap-10">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-earth-leather dark:text-stone-ash text-xs uppercase tracking-[0.2em] hover:text-accent-gold transition-all duration-300"
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4 sm:gap-6">
          <button 
            onClick={onToggleTheme}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-earth-leather dark:text-accent-gold"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button 
            onClick={() => scrollToSection('reservations')}
            className="hidden sm:block px-6 py-2 border border-accent-gold text-accent-gold text-[10px] uppercase tracking-widest hover:bg-accent-gold hover:text-black transition-all"
          >
            Book a Table
          </button>
          
          <button 
            className="text-earth-leather dark:text-stone-ash p-2 md:hidden z-[60] bg-black/5 dark:bg-black/40 rounded-full"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={24} className="text-accent-gold" /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-50 bg-stone-sand dark:bg-[#0d0d0d] flex flex-col items-center justify-center transition-all duration-500 ease-in-out md:hidden ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        {/* Background Texture and Close Area */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-10 dark:opacity-20 pointer-events-none" />
        <div 
          className="absolute inset-0 bg-white/20 dark:bg-black/60 backdrop-blur-sm" 
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        <nav className="relative z-[60] flex flex-col items-center gap-8 px-10">
          <div className="w-12 h-12 border-2 border-accent-gold/30 rounded-full flex items-center justify-center mb-6">
            <span className="font-accent text-accent-gold">K</span>
          </div>
          
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="mobile-nav-link text-[#0d0d0d] dark:text-stone-sand text-4xl font-header tracking-widest hover:text-accent-gold transition-colors"
            >
              {item}
            </button>
          ))}
          
          <button 
            onClick={() => scrollToSection('reservations')}
            className="mobile-nav-link mt-8 px-12 py-5 bg-accent-gold text-black font-bold uppercase tracking-widest text-[11px] shadow-[0_0_30px_rgba(212,165,116,0.3)]"
          >
            Book a Table
          </button>

          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-12 text-earth-leather dark:text-stone-ash/60 uppercase tracking-[0.4em] text-[10px] flex flex-col items-center gap-2"
          >
            <div className="w-px h-10 bg-gradient-to-b from-transparent to-earth-warm/40" />
            Close Portal
          </button>
        </nav>
      </div>
    </>
  );
};

export default Header;
