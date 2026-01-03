
import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Experience from './components/Experience';
import MenuSection from './components/MenuSection';
import Testimonials from './components/Testimonials';
import GalleryTorch from './components/GalleryTorch';
import ReservationMap from './components/ReservationMap';
import Header from './components/Header';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Page entry animation
    const timer = setTimeout(() => {
      setIsLoaded(true);
      gsap.to('.loader-overlay', {
        opacity: 0,
        duration: 1.5,
        onComplete: () => {
          document.querySelector('.loader-overlay')?.remove();
        }
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Sync theme to HTML class for Tailwind dark mode
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(theme);
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div ref={containerRef} className="relative w-full bg-white dark:bg-[#0d0d0d] text-[#0d0d0d] dark:text-stone-sand font-body transition-colors duration-500 selection:bg-accent-gold selection:text-black">
      {/* Loader Overlay */}
      <div className="loader-overlay fixed inset-0 z-[100] flex items-center justify-center bg-[#0d0d0d]">
        <div className="text-center">
          <h1 className="font-accent text-3xl text-accent-gold animate-pulse tracking-widest">KAPADOCCIA</h1>
          <p className="font-body text-stone-ash mt-4 text-xs uppercase tracking-[0.3em]">Preparing the Cave</p>
        </div>
      </div>

      <Header theme={theme} onToggleTheme={toggleTheme} />
      
      <main>
        <Hero />
        <MenuSection />
        <AboutUs />
        <Experience />
        <GalleryTorch />
        <Testimonials />
        <ReservationMap />
      </main>

      <footer className="py-12 bg-stone-sand dark:bg-black/80 text-center border-t border-earth-warm/30 transition-colors duration-500">
        <p className="font-accent text-accent-gold text-lg mb-4">Kapadoccia</p>
        <p className="text-earth-warm dark:text-stone-ash text-sm font-light">
          Victoria Island, Lagos, Nigeria • Since MMXV
        </p>
        <div className="flex justify-center gap-6 mt-8">
          {['Instagram', 'Facebook', 'TripAdvisor'].map((social) => (
            <a key={social} href="#" className="text-earth-leather dark:text-stone-ash hover:text-accent-gold transition-colors text-xs uppercase tracking-widest">{social}</a>
          ))}
        </div>
      </footer>
    </div>
  );
};

export default App;
