
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Droplets, Sparkles, ChefHat, Users } from 'lucide-react';

const chambers = [
  {
    title: "The Entrance",
    icon: <Sparkles className="text-accent-gold" />,
    description: "Cross the threshold into another world where the city fades and the ancient stone speaks.",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&q=80&w=1200",
    quote: "A gateway between time and taste."
  },
  {
    title: "The Ambiance",
    icon: <Droplets className="text-accent-gold" />,
    description: "Hear the gentle cascade, feel the cool stone, and bask in the golden warmth of a thousand candles.",
    image: "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80&w=1200",
    quote: "Nature's architecture, human touch."
  },
  {
    title: "The Fusion",
    icon: <ChefHat className="text-accent-gold" />,
    description: "A culinary marriage of Turkish spices and Nigerian traditions, forged in the hearth of our kitchen.",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200",
    quote: "Spices that tell a story."
  },
  {
    title: "The Moments",
    icon: <Users className="text-accent-gold" />,
    description: "Perfect for whispered dates, jubilant celebrations, and the quiet awe of discovery.",
    image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=1200",
    quote: "Reserved for the unforgettable."
  }
];

const Experience: React.FC = () => {
  const horizontalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!horizontalRef.current || !triggerRef.current) return;

    let ctx = gsap.context(() => {
      const isDesktop = window.innerWidth >= 768;

      if (isDesktop) {
        const totalWidth = horizontalRef.current!.scrollWidth - window.innerWidth;
        const numSections = chambers.length + 1;

        gsap.to(horizontalRef.current, {
          x: -totalWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: triggerRef.current,
            pin: true,
            start: 'top top',
            end: () => `+=${totalWidth * 1.5}`,
            scrub: 1,
            snap: {
              snapTo: 1 / (numSections - 1),
              duration: { min: 0.2, max: 0.5 },
              delay: 0.1,
              ease: 'power1.inOut'
            },
            invalidateOnRefresh: true,
          }
        });
      } else {
        // Simple reveal animation for mobile vertical stack
        gsap.utils.toArray('.mobile-chamber-item').forEach((section: any) => {
          gsap.from(section, {
            opacity: 0,
            y: 50,
            duration: 1,
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          });
        });
      }
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="experience" ref={triggerRef} className="bg-[#0d0d0d] overflow-hidden">
      {/* Desktop Horizontal Scroll */}
      <div ref={horizontalRef} className="hidden md:flex flex-nowrap h-screen">
        <section className="min-w-screen w-screen h-full flex items-center justify-center bg-stone-sand px-20 flex-shrink-0">
          <div className="max-w-4xl text-black">
            <span className="font-accent text-accent-wine tracking-[0.4em] uppercase text-sm block mb-6">Explore</span>
            <h2 className="font-header text-6xl md:text-8xl mb-8 leading-tight">Chambers of <br/><span className="italic font-light">Sensory Delight.</span></h2>
            <p className="font-body text-xl text-earth-warm max-w-2xl leading-relaxed">
              Descend into our subterranean sanctuary. Each chamber reveals a different chapter of our story.
            </p>
          </div>
        </section>

        {chambers.map((chamber, idx) => (
          <section key={idx} className="min-w-screen w-screen h-full flex flex-row items-center justify-center px-20 gap-12 bg-[#0d0d0d] relative flex-shrink-0">
            <div className="absolute top-10 left-10 text-[10vw] font-header font-black opacity-5 text-accent-gold pointer-events-none">
              0{idx + 1}
            </div>
            
            <div className="flex-1 max-w-xl z-10">
              <div className="mb-6 flex items-center gap-4">
                <div className="p-4 rounded-full bg-accent-gold/10 border border-accent-gold/20">
                  {chamber.icon}
                </div>
                <h3 className="font-header text-5xl text-stone-sand">{chamber.title}</h3>
              </div>
              <p className="font-body text-stone-ash text-xl leading-relaxed mb-8">
                {chamber.description}
              </p>
              <div className="pt-8 border-t border-earth-warm/30 italic text-accent-gold font-accent text-sm">
                "{chamber.quote}"
              </div>
            </div>

            <div className="flex-1 w-auto h-[70vh] relative group overflow-hidden bg-[#1a1a1a]">
              <img 
                src={chamber.image} 
                alt={chamber.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </section>
        ))}
      </div>

      {/* Mobile Vertical List */}
      <div className="md:hidden flex flex-col px-6 py-20 gap-20">
        <div className="mb-10 text-center">
          <span className="font-accent text-accent-gold tracking-[0.4em] uppercase text-[10px] block mb-4">Explore</span>
          <h2 className="font-header text-4xl mb-6 text-stone-sand leading-tight">Chambers of <br/><span className="italic">Sensory Delight.</span></h2>
          <p className="text-stone-ash text-sm leading-relaxed">
            Descend into our subterranean sanctuary. Each chamber reveals a different chapter of our story.
          </p>
        </div>

        {chambers.map((chamber, idx) => (
          <div key={idx} className="mobile-chamber-item flex flex-col gap-6">
            <div className="relative h-[300px] rounded-sm overflow-hidden border border-white/5">
              <img src={chamber.image} alt={chamber.title} className="w-full h-full object-cover brightness-75" />
              <div className="absolute top-4 left-4 font-header text-accent-gold opacity-50 text-2xl font-bold">0{idx + 1}</div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4">
                <div className="p-2 rounded-full bg-accent-gold/20 border border-accent-gold/20 w-max mb-2">
                   {React.cloneElement(chamber.icon as React.ReactElement, { size: 18 })}
                </div>
                <h3 className="font-header text-2xl text-stone-sand">{chamber.title}</h3>
              </div>
            </div>
            <p className="text-stone-ash text-sm leading-relaxed px-2">
              {chamber.description}
            </p>
            <div className="italic text-accent-gold font-accent text-[10px] tracking-widest px-2 border-l border-accent-gold/30">
              "{chamber.quote}"
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
