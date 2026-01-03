
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollText, Globe, History } from 'lucide-react';

const AboutUs: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-content-item', {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      });

      gsap.to('.floating-stone', {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about-us" ref={sectionRef} className="relative py-24 md:py-40 bg-stone-sand text-earth-warm overflow-hidden transition-colors duration-500">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#fdfaf5] -skew-x-12 translate-x-1/4 pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Visual Storytelling Side */}
          <div className="flex-1 w-full relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200" 
                alt="Heritage Interior" 
                className="w-full h-full object-cover brightness-95"
              />
              <div className="absolute inset-0 border-[20px] border-white/20 pointer-events-none" />
            </div>
            {/* Floating Info Card */}
            <div className="floating-stone absolute -bottom-10 -right-6 md:-right-12 bg-white dark:bg-black/80 p-8 md:p-12 shadow-2xl max-w-xs border border-accent-gold/20 transition-colors duration-500">
              <span className="font-accent text-accent-gold text-2xl block mb-2 tracking-widest">EST. 2015</span>
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-earth-leather dark:text-stone-ash mb-4">A Legacy Carved in Silence</p>
              <div className="w-8 h-px bg-accent-gold" />
            </div>
          </div>

          {/* Narrative Side */}
          <div className="flex-1 w-full">
            <div className="about-content-item mb-8">
              <h2 className="font-accent text-accent-wine tracking-[0.5em] uppercase text-xs mb-6">Our Heritage</h2>
              <h1 className="font-header text-5xl md:text-7xl mb-8 leading-tight text-black dark:text-stone-sand">
                A Tale of <span className="italic">Two Worlds.</span>
              </h1>
            </div>
            
            <div className="about-content-item space-y-6 md:space-y-8">
              <p className="font-body text-lg md:text-xl leading-relaxed text-earth-warm dark:text-stone-ash font-medium">
                Kapadoccia was born from a whispered dream in the heart of Victoria Island. Since 2015, we have invited the bold to leave the city’s roar behind and descend into a sanctuary where time holds no sway.
              </p>
              <p className="font-body text-base leading-relaxed text-earth-leather/80 dark:text-stone-ash/60">
                Our legacy is a bridge across continents—marrying the ancient, spice-laden traditions of Turkey with the vibrant, earthy soul of Nigeria. It is a dialogue between fire and stone, curated by hands that respect the raw materials of the earth.
              </p>
            </div>

            <div className="about-content-item mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-earth-warm/10">
              <div className="flex flex-col gap-3">
                <Globe className="text-accent-gold" size={24} />
                <h4 className="font-header text-lg dark:text-stone-sand">Culinary Fusion</h4>
                <p className="text-xs leading-relaxed opacity-70 italic dark:text-stone-ash">Bridging continents through spice and smoke.</p>
              </div>
              <div className="flex flex-col gap-3">
                <History className="text-accent-gold" size={24} />
                <h4 className="font-header text-lg dark:text-stone-sand">9 Years of Awe</h4>
                <p className="text-xs leading-relaxed opacity-70 italic dark:text-stone-ash">Defining subterranean luxury since MMXV.</p>
              </div>
              <div className="flex flex-col gap-3">
                <ScrollText className="text-accent-gold" size={24} />
                <h4 className="font-header text-lg dark:text-stone-sand">Ancient Soul</h4>
                <p className="text-xs leading-relaxed opacity-70 italic dark:text-stone-ash">A setting preserved for the unforgettable.</p>
              </div>
            </div>

            <div className="about-content-item mt-12">
               <button 
                 onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
                 className="group flex items-center gap-4 text-xs uppercase tracking-widest font-bold text-black dark:text-stone-sand hover:text-accent-wine transition-colors"
               >
                 Journey deeper
                 <div className="w-12 h-px bg-accent-gold group-hover:w-20 transition-all duration-500" />
               </button>
            </div>
          </div>

        </div>
      </div>

      {/* Aesthetic Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-stone-sand to-transparent pointer-events-none dark:from-[#0d0d0d]" />
    </section>
  );
};

export default AboutUs;
