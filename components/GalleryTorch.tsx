
import React, { useState, useEffect, useRef } from 'react';
import { Camera } from 'lucide-react';

const galleryImages = [
  "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80&w=800", // Grotto Interior (Image 1)
  "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80&w=800", // Replaced Image 2 with Image 1
  "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=800", // Group Dining (Image 3)
  "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&q=80&w=800", // Mystical Entrance (Image 4)
  "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80&w=800", // Replaced Image 5 with Image 1
  "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&q=80&w=800"  // Candle Light Detail (Image 6)
];

const GalleryTorch: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isRevealed, setIsRevealed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current && !isRevealed) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isRevealed]);

  return (
    <section id="gallery" className="py-24 bg-white dark:bg-black relative transition-colors duration-500" ref={containerRef}>
      <div className="container mx-auto px-6 mb-16 text-center">
        <h2 className="font-accent text-accent-gold tracking-[0.5em] uppercase text-[10px] md:text-sm mb-6">Immersion</h2>
        <h1 className="font-header text-5xl md:text-7xl text-[#0d0d0d] dark:text-stone-sand">Kapadoccia <span className="italic">Glow</span></h1>
        {!isRevealed && <p className="mt-8 text-earth-leather dark:text-stone-ash max-w-2xl mx-auto uppercase tracking-widest text-[10px] animate-pulse">Illuminate the depths with your touch</p>}
      </div>

      <div className="relative h-auto md:h-[800px] w-full max-w-7xl mx-auto px-6 overflow-hidden">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 h-full">
          {galleryImages.map((src, i) => (
            <div key={i} className="relative overflow-hidden group aspect-square md:aspect-auto border border-black/5 dark:border-white/5">
              <img 
                src={src} 
                alt={`Gallery ${i}`} 
                className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${!isRevealed ? 'brightness-50' : 'brightness-100'}`}
              />
              {!isRevealed && <div className="absolute inset-0 bg-black/60 pointer-events-none" />}
            </div>
          ))}
        </div>

        {/* Torch Mask - Desktop Only */}
        {!isRevealed && (
          <>
            <div 
              className="absolute inset-0 pointer-events-none hidden md:block"
              style={{
                background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, transparent 0%, rgba(0,0,0,0.95) 80%, #000 100%)`
              }}
            />
            
            <div 
              className="absolute pointer-events-none transition-transform duration-75 ease-out mix-blend-screen hidden md:block"
              style={{
                left: mousePos.x,
                top: mousePos.y,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <div className="w-48 h-48 bg-accent-gold/20 blur-3xl animate-pulse rounded-full" />
            </div>
          </>
        )}
      </div>

      <div className="mt-20 flex justify-center">
        <button 
          onClick={() => setIsRevealed(!isRevealed)}
          className="flex items-center gap-3 px-10 py-5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-accent-gold text-earth-leather dark:text-stone-sand uppercase tracking-[0.3em] text-[10px] transition-all duration-500 hover:shadow-[0_0_20px_rgba(212,165,116,0.2)]"
        >
          <Camera size={16} className="text-accent-gold" />
          {isRevealed ? 'Ignite the Darkness' : 'View All Treasures'}
        </button>
      </div>
    </section>
  );
};

export default GalleryTorch;
