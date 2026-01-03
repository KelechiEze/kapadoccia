
import React from 'react';
import { Star } from 'lucide-react';

const reviews = [
  {
    author: "Zainab A.",
    quote: "A culinary sanctuary. The transition from the bustling Lagos streets to this tranquil grotto is pure magic.",
    stars: 5,
    date: "MMXXIV"
  },
  {
    author: "Christopher M.",
    quote: "The flavors are as deep as the cave itself. The fusion of Nigerian ingredients with Turkish techniques is masterful.",
    stars: 5,
    date: "MMXXIII"
  },
  {
    author: "Elena R.",
    quote: "Perfect for our anniversary. The candlelight against the stone walls creates an atmosphere unlike any other.",
    stars: 5,
    date: "MMXXIV"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#111] relative border-y border-white/5">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-40 pointer-events-none" />
      
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <h2 className="font-accent text-accent-gold tracking-[0.5em] uppercase text-sm mb-6">Cave Chronicles</h2>
          <h1 className="font-header text-5xl md:text-6xl text-stone-sand">Whispers in <span className="italic">the Stone</span></h1>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {reviews.map((review, i) => (
            <div key={i} className="relative p-8 group">
              {/* Carved background effect */}
              <div className="absolute inset-0 bg-[#1a1a1a] shadow-inner opacity-40 rounded-sm border border-white/5" />
              
              <div className="relative z-10">
                <div className="flex gap-1 mb-6">
                  {[...Array(review.stars)].map((_, j) => (
                    <Star key={j} size={14} className="fill-accent-gold text-accent-gold animate-pulse" style={{ animationDelay: `${j * 200}ms` }} />
                  ))}
                </div>
                
                <p className="font-header text-2xl text-stone-ash leading-relaxed mb-8 italic">
                  "{review.quote}"
                </p>
                
                <div className="flex items-center justify-between border-t border-earth-warm/20 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent-gold/20 flex items-center justify-center font-accent text-accent-gold border border-accent-gold/40">
                      {review.author[0]}
                    </div>
                    <span className="font-accent text-xs tracking-widest text-stone-sand">{review.author}</span>
                  </div>
                  <span className="text-[10px] font-body text-earth-leather tracking-widest">{review.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Cave Drawing Decoration */}
        <div className="mt-20 flex justify-center opacity-10 pointer-events-none">
           <svg width="200" height="100" viewBox="0 0 200 100" className="fill-stone-ash">
             <path d="M10 50 Q 50 10 90 50 T 170 50" stroke="currentColor" strokeWidth="2" fill="none" />
             <circle cx="90" cy="50" r="4" fill="currentColor" />
             <path d="M40 70 L60 80 L50 90 Z" fill="currentColor" />
             <path d="M140 70 L160 80 L150 90 Z" fill="currentColor" />
           </svg>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
