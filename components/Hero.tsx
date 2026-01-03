
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ChevronDown, LucideMousePointer2, ArrowDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const heroImages = [
  "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1554672408-730436b60dde?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2000"
];

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const leftStone = useRef<HTMLDivElement>(null);
  const rightStone = useRef<HTMLDivElement>(null);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    // Image cycling logic
    const interval = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % heroImages.length);
    }, 8000);

    // Main cinematic timeline
    tl.current = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.2,
        pin: true,
        onUpdate: (self) => {
          if (self.progress > 0.05 && !hasInteracted) {
            setHasInteracted(true);
          }
        }
      }
    });

    // Heavy Stone Parting - with a more "animatic" slow start
    tl.current.to(leftStone.current, { 
      x: '-105%', 
      duration: 3, 
      ease: "power2.inOut" 
    }, 0);
    
    tl.current.to(rightStone.current, { 
      x: '105%', 
      duration: 3, 
      ease: "power2.inOut" 
    }, 0);
    
    // Zoom out the interior for depth
    tl.current.fromTo('.hero-video-container', 
      { scale: 1.2, filter: 'blur(10px)' }, 
      { scale: 1, filter: 'blur(0px)', duration: 3, ease: 'power1.inOut' }, 
      0
    );

    // Light flare reveal effect
    tl.current.fromTo('.reveal-flare',
      { opacity: 0, scale: 0.5 },
      { opacity: 0.4, scale: 1.5, duration: 1.5, ease: 'power2.out' },
      0.2
    );

    // Text Reveal
    tl.current.fromTo('.hero-content', 
      { opacity: 0, y: 100, letterSpacing: '0.5em' },
      { opacity: 1, y: 0, letterSpacing: '0em', duration: 2, ease: 'power3.out' },
      0.8
    );

    // Instruction animation
    gsap.fromTo('.scroll-instruction',
      { opacity: 0.4, y: 0 },
      { opacity: 1, y: 10, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut' }
    );

    return () => clearInterval(interval);
  }, []);

  const handleUnveil = () => {
    if (hasInteracted) return;
    setHasInteracted(true);
    
    gsap.to(window, {
      scrollTo: window.innerHeight,
      duration: 3,
      ease: 'expo.inOut'
    });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Account for fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      ref={heroRef} 
      onClick={handleUnveil}
      className="relative h-screen w-full overflow-hidden bg-black cursor-pointer select-none"
    >
      {/* Interior Revealed Content */}
      <div className="hero-video-container absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#0d0d0d] z-10" />
        
        {heroImages.map((img, idx) => (
          <img 
            key={img}
            src={img} 
            alt="Kapadoccia Interior"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[3000ms] ease-in-out ${idx === currentImgIndex ? 'opacity-100' : 'opacity-0'} brightness-[0.5] contrast-110`}
          />
        ))}

        {/* Light Flare Reveal */}
        <div className="reveal-flare absolute inset-0 z-20 bg-gradient-radial from-accent-gold/20 to-transparent pointer-events-none mix-blend-screen" />
      </div>

      <div className="hero-content relative z-30 h-full flex flex-col items-center justify-center text-center px-6">
        <h2 className="font-accent text-accent-gold text-[10px] md:text-sm tracking-[0.8em] mb-6 uppercase animate-pulse">Ethereal Subterranean Dining</h2>
        <h1 className="hero-title font-header text-5xl md:text-8xl lg:text-9xl mb-12 leading-tight max-w-6xl text-stone-sand drop-shadow-2xl">
          Taste the <br/><span className="italic text-accent-gold font-light">Ancient Echo.</span>
        </h1>
        
        <div className="flex flex-col sm:flex-row gap-6 mt-4">
          <button 
            onClick={(e) => { e.stopPropagation(); scrollToSection('menu'); }}
            className="px-14 py-5 bg-accent-gold text-black font-bold text-[11px] uppercase tracking-[0.3em] hover:tracking-[0.4em] transition-all shadow-[0_20px_50px_rgba(212,165,116,0.2)]"
          >
            Enter the Ritual
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); scrollToSection('about-us'); }}
            className="px-14 py-5 border border-stone-ash/20 text-stone-sand text-[11px] uppercase tracking-[0.3em] backdrop-blur-md hover:border-accent-gold transition-all"
          >
            The Genesis
          </button>
        </div>

        <div className="absolute bottom-12 flex flex-col items-center gap-2 animate-bounce cursor-pointer" onClick={(e) => { e.stopPropagation(); scrollToSection('menu'); }}>
          <span className="text-[10px] uppercase tracking-widest text-accent-gold">Scroll Down</span>
          <ArrowDown size={20} className="text-accent-gold" />
        </div>
      </div>

      {/* Cinematic Curtain Doors */}
      <div ref={leftStone} className="absolute inset-y-0 left-0 w-1/2 z-40 bg-[#121212] shadow-[40px_0_100px_rgba(0,0,0,1)] border-r border-earth-warm/10 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-40 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-transparent via-accent-gold/20 to-transparent" />
      </div>

      <div ref={rightStone} className="absolute inset-y-0 right-0 w-1/2 z-40 bg-[#121212] shadow-[-40px_0_100px_rgba(0,0,0,1)] border-l border-earth-warm/10 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-40 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-l from-black via-black/40 to-transparent" />
        <div className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-transparent via-accent-gold/20 to-transparent" />
        
        {!hasInteracted && (
          <div className="absolute inset-0 flex items-center justify-center -translate-x-1/2 pointer-events-none">
            <div className="flex flex-col items-center gap-6 opacity-80">
               <div className="w-12 h-12 rounded-full border border-accent-gold/30 flex items-center justify-center animate-ping">
                  <LucideMousePointer2 size={16} className="text-accent-gold" />
               </div>
               <div className="text-center space-y-2">
                 <p className="font-accent text-accent-gold text-[10px] tracking-[0.5em] uppercase">The portal awaits</p>
                 <p className="text-stone-ash/40 text-[9px] uppercase tracking-[0.3em]">Tap or Scroll to reveal</p>
               </div>
            </div>
          </div>
        )}
      </div>

      <div className={`fixed bottom-10 left-1/2 -translate-x-1/2 z-[45] transition-opacity duration-1000 ${hasInteracted ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <div className="scroll-instruction flex flex-col items-center gap-4">
          <div className="h-20 w-px bg-gradient-to-b from-transparent to-accent-gold/40" />
          <p className="font-accent text-accent-gold text-[9px] tracking-[0.6em] uppercase whitespace-nowrap bg-black/60 px-6 py-3 border border-accent-gold/10 backdrop-blur-md rounded-full shadow-2xl">
            Scroll to Unveil Kapadoccia
          </p>
          <ChevronDown size={20} className="text-accent-gold animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
