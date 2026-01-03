
import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Flame, Waves, Wine, Leaf, ChevronLeft, MapPin, CreditCard, Bike, CheckCircle2 } from 'lucide-react';
import { gsap } from 'gsap';

const menuItems = [
  {
    id: 1,
    category: "Starters",
    icon: <Sparkles />,
    name: "Volcanic Scallops",
    price: 19500,
    priceStr: "₦19,500",
    desc: "Hand-dived scallops seared on volcanic stone, served with a yuzu-miso glaze and black garlic soil.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    category: "Mains",
    icon: <Flame />,
    name: "Cave Aged Ribeye",
    price: 42000,
    priceStr: "₦42,000",
    desc: "45-day dry-aged beef, crusted with ancient sea salt and served with marrow butter.",
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    category: "Seafood",
    icon: <Waves />,
    name: "Saffron Sea Bass",
    price: 28500,
    priceStr: "₦28,500",
    desc: "Wild-caught bass from Lagos shores, finished with Turkish saffron and preserved lemon.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    category: "Elixirs",
    icon: <Wine />,
    name: "Obsidian Nectar",
    price: 9500,
    priceStr: "₦9,500",
    desc: "Charcoal-activated botanical blend, pomegranate reduction, and crushed mystical herbs.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    category: "Starters",
    icon: <Sparkles />,
    name: "Truffle Mushrooms",
    price: 14000,
    priceStr: "₦14,000",
    desc: "Earth-harvested fungi, black truffle essence, served in a toasted stone-ground vessel.",
    image: "https://images.unsplash.com/photo-1430931071372-38127bd472b8?auto=format&fit=crop&q=80&w=800"
  },
];

const MenuItem: React.FC<{ item: any }> = ({ item }) => {
  const [isCracked, setIsCracked] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [orderStep, setOrderStep] = useState(1);
  const [orderData, setOrderData] = useState({
    quantity: 1,
    address: '',
    payment: 'delivery' // 'delivery' or 'online'
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const toggleFlip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped(!isFlipped);
    if (!isFlipped) setOrderStep(1);
  };

  const handleNextStep = (e: React.MouseEvent) => {
    e.stopPropagation();
    setOrderStep(prev => prev + 1);
  };

  const handleSubmitOrder = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsProcessing(true);

    if (orderData.payment === 'online') {
      // Mock Payment Gateway Redirection
      setTimeout(() => {
        setOrderStep(4);
        setIsProcessing(false);
      }, 2000);
    } else {
      // Mock Order Placement
      setTimeout(() => {
        setOrderStep(4);
        setIsProcessing(false);
      }, 1500);
    }
  };

  return (
    <div className="relative w-72 md:w-80 h-[500px] md:h-[550px] flex-shrink-0 perspective-1000 group menu-card snap-center">
      <div 
        ref={cardRef}
        className={`relative w-full h-full transition-transform duration-700 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}
      >
        {/* FRONT OF CARD */}
        <div className="absolute inset-0 backface-hidden">
          {/* Cracked Stone Layer */}
          <div 
            onClick={() => setIsCracked(!isCracked)}
            className={`absolute inset-0 bg-[#2a2a2a] rounded-lg shadow-2xl transition-all duration-700 z-20 cursor-pointer ${isCracked ? 'opacity-0 pointer-events-none scale-95 translate-y-10' : 'opacity-100 scale-100'}`}
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
              <div className="text-accent-gold mb-4 scale-150">{item.icon}</div>
              <h4 className="font-accent text-stone-ash tracking-widest uppercase text-[10px] mb-2">{item.category}</h4>
              <h3 className="font-header text-2xl md:text-3xl text-stone-sand mb-6">{item.name}</h3>
              <div className="w-12 h-px bg-accent-gold/40 mb-6" />
              <p className="text-[10px] text-accent-gold uppercase tracking-[0.3em] animate-pulse">Touch to unearth</p>
            </div>
          </div>

          {/* Item Detail Layer */}
          <div className={`absolute inset-0 bg-[#1a1a1a] border border-accent-gold/30 rounded-lg overflow-hidden transition-all duration-500 z-10 flex flex-col`}>
            <div className="relative h-1/2 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent" />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-header text-xl md:text-2xl text-stone-sand">{item.name}</h3>
                <span className="font-accent text-accent-gold text-base md:text-lg">{item.priceStr}</span>
              </div>
              <p className="text-stone-ash text-xs md:text-sm leading-relaxed mb-6 flex-1">
                {item.desc}
              </p>
              <button 
                onClick={toggleFlip}
                className="w-full py-4 bg-accent-gold/5 border border-accent-gold/40 text-accent-gold text-[10px] uppercase tracking-widest hover:bg-accent-gold hover:text-black transition-all font-bold"
              >
                Order Creation
              </button>
            </div>
          </div>
        </div>

        {/* BACK OF CARD (The Order Ritual) */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#0d0d0d] border border-accent-gold/50 rounded-lg overflow-hidden z-30 flex flex-col">
           <div className="p-6 h-full flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <button onClick={toggleFlip} className="text-stone-ash hover:text-accent-gold transition-colors">
                  <ChevronLeft size={20} />
                </button>
                <h3 className="font-accent text-accent-gold text-[10px] tracking-[0.3em] uppercase">The Ritual of Order</h3>
                <div className="w-5" />
              </div>

              {orderStep === 1 && (
                <div className="flex-1 flex flex-col justify-center text-center animate-in fade-in slide-in-from-bottom-4">
                  <span className="text-accent-gold mb-2 block font-header text-lg">{item.name}</span>
                  <label className="text-[10px] text-stone-ash uppercase tracking-widest mb-6">How many shall we prepare?</label>
                  <div className="flex items-center justify-center gap-8 mb-10">
                    <button 
                        onClick={(e) => { e.stopPropagation(); setOrderData(prev => ({...prev, quantity: Math.max(1, prev.quantity - 1)}))}}
                        className="w-12 h-12 rounded-full border border-accent-gold/20 flex items-center justify-center text-accent-gold hover:bg-accent-gold/10 transition-colors"
                    >-</button>
                    <span className="text-5xl font-header text-stone-sand">{orderData.quantity}</span>
                    <button 
                        onClick={(e) => { e.stopPropagation(); setOrderData(prev => ({...prev, quantity: prev.quantity + 1}))}}
                        className="w-12 h-12 rounded-full border border-accent-gold/20 flex items-center justify-center text-accent-gold hover:bg-accent-gold/10 transition-colors"
                    >+</button>
                  </div>
                  <button 
                    onClick={handleNextStep}
                    className="w-full py-4 bg-accent-gold text-black font-bold text-[10px] uppercase tracking-widest shadow-[0_0_20px_rgba(212,165,116,0.2)]"
                  >
                    Set Location
                  </button>
                </div>
              )}

              {orderStep === 2 && (
                <div className="flex-1 flex flex-col justify-center animate-in fade-in slide-in-from-bottom-4">
                  <div className="text-center mb-8">
                    <MapPin className="text-accent-gold mx-auto mb-4" size={32} />
                    <label className="text-[10px] text-stone-ash uppercase tracking-widest">Where shall the rider descend?</label>
                  </div>
                  <textarea 
                    autoFocus
                    placeholder="House address, street details, cave markings..."
                    className="w-full h-32 bg-white/5 border border-accent-gold/20 text-stone-sand p-4 text-sm rounded-sm focus:outline-none focus:border-accent-gold transition-colors resize-none mb-6"
                    value={orderData.address}
                    onChange={(e) => setOrderData({...orderData, address: e.target.value})}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <button 
                    disabled={!orderData.address}
                    onClick={handleNextStep}
                    className={`w-full py-4 bg-accent-gold text-black font-bold text-[10px] uppercase tracking-widest shadow-[0_0_20px_rgba(212,165,116,0.2)] ${!orderData.address && 'opacity-50 cursor-not-allowed'}`}
                  >
                    Select Payment Path
                  </button>
                </div>
              )}

              {orderStep === 3 && (
                <div className="flex-1 flex flex-col justify-center animate-in fade-in slide-in-from-bottom-4">
                  <div className="text-center mb-8">
                    <CreditCard className="text-accent-gold mx-auto mb-4" size={32} />
                    <label className="text-[10px] text-stone-ash uppercase tracking-widest">Choose your tribute</label>
                  </div>
                  
                  <div className="space-y-4 mb-10">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setOrderData({...orderData, payment: 'delivery'})}}
                      className={`w-full p-4 border rounded-sm flex items-center justify-between transition-all ${orderData.payment === 'delivery' ? 'border-accent-gold bg-accent-gold/10' : 'border-white/10 bg-white/5'}`}
                    >
                      <span className="text-[10px] uppercase tracking-widest text-stone-sand">Pay on Delivery</span>
                      <div className={`w-3 h-3 rounded-full border ${orderData.payment === 'delivery' ? 'bg-accent-gold border-accent-gold' : 'border-white/30'}`} />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setOrderData({...orderData, payment: 'online'})}}
                      className={`w-full p-4 border rounded-sm flex items-center justify-between transition-all ${orderData.payment === 'online' ? 'border-accent-gold bg-accent-gold/10' : 'border-white/10 bg-white/5'}`}
                    >
                      <span className="text-[10px] uppercase tracking-widest text-stone-sand">Pay via Portal (Paystack)</span>
                      <div className={`w-3 h-3 rounded-full border ${orderData.payment === 'online' ? 'bg-accent-gold border-accent-gold' : 'border-white/30'}`} />
                    </button>
                  </div>

                  <div className="flex justify-between items-center mb-6 px-2">
                    <span className="text-[10px] text-stone-ash uppercase tracking-widest">Total Tribute:</span>
                    <span className="font-header text-xl text-accent-gold">₦{(item.price * orderData.quantity).toLocaleString()}</span>
                  </div>

                  <button 
                    onClick={handleSubmitOrder}
                    className="w-full py-4 bg-accent-gold text-black font-bold text-[11px] uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(212,165,116,0.4)] flex items-center justify-center gap-3 overflow-hidden group"
                  >
                    {isProcessing ? (
                       <div className="flex items-center gap-2">
                          <div className="w-3 h-3 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          <span>Processing...</span>
                       </div>
                    ) : (
                      <span>Seal the Creation</span>
                    )}
                  </button>
                </div>
              )}

              {orderStep === 4 && (
                <div className="flex-1 flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-700">
                   <div className="w-16 h-16 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold mb-6 border border-accent-gold/40">
                      <CheckCircle2 size={32} />
                   </div>
                   <h3 className="font-header text-2xl text-stone-sand mb-4">Feast Confirmed.</h3>
                   <div className="w-full bg-white/5 border border-white/5 rounded-sm p-4 mb-6">
                      <div className="flex items-center gap-3 text-accent-gold mb-3">
                        <Bike size={18} />
                        <span className="text-[10px] uppercase tracking-widest font-bold">Rider Dispatched</span>
                      </div>
                      <p className="text-[10px] text-stone-ash leading-relaxed uppercase tracking-widest">
                         Shadow Rider <span className="text-accent-gold">"Onyeka"</span> is navigating the depths.<br/>Estimated arrival: <span className="text-accent-gold">25-35 Moons</span>.
                      </p>
                   </div>
                   <button 
                    onClick={toggleFlip}
                    className="text-stone-ash hover:text-accent-gold transition-colors text-[9px] uppercase tracking-[0.4em]"
                   >
                     Return to Menu
                   </button>
                </div>
              )}
           </div>
        </div>
      </div>
      
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};

const MenuSection: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [filteredItems, setFilteredItems] = useState(menuItems);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Elegant reveal animation when filter changes
    const cards = gsap.utils.toArray('.menu-card');
    gsap.to(cards, {
      opacity: 0,
      scale: 0.95,
      y: 10,
      duration: 0.3,
      stagger: 0.05,
      ease: 'power2.in',
      onComplete: () => {
        const next = filter === 'All' ? menuItems : menuItems.filter(i => i.category === filter);
        setFilteredItems(next);
        gsap.to('.menu-card', {
          opacity: 1,
          scale: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.5,
          ease: 'power3.out'
        });
        if (containerRef.current) containerRef.current.scrollLeft = 0;
      }
    });
  }, [filter]);

  const categories = [
    { icon: <Sparkles size={16}/>, label: 'Starters' },
    { icon: <Flame size={16}/>, label: 'Mains' },
    { icon: <Waves size={16}/>, label: 'Seafood' },
    { icon: <Wine size={16}/>, label: 'Elixirs' }
  ];

  return (
    <section id="menu" className="py-24 bg-[#080808] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/black-rock.png')]" />
      
      <div className="container mx-auto px-6 mb-16 md:mb-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-accent text-accent-gold tracking-[0.5em] uppercase text-[10px] md:text-sm mb-6">Discovery</h2>
          <h1 className="font-header text-5xl md:text-7xl mb-8 md:mb-10">Unearthed <span className="italic">Flavors</span></h1>
          <p className="font-body text-stone-ash text-sm md:text-lg leading-relaxed">
            Our menu is carved from the earth. Select a path below to see what the cave has provided today.
          </p>
        </div>
      </div>

      {/* Filter Navigation */}
      <div className="flex flex-wrap justify-center mb-16 gap-4 md:gap-8 px-6">
        <button 
          onClick={() => setFilter('All')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full border transition-all duration-500 ${filter === 'All' ? 'bg-accent-gold border-accent-gold text-black shadow-[0_0_20px_rgba(212,165,116,0.3)]' : 'border-white/10 text-stone-ash hover:border-accent-gold/50'}`}
        >
          <Leaf size={14} />
          <span className="text-[10px] uppercase tracking-widest font-bold">All</span>
        </button>
        {categories.map((cat, i) => (
          <button 
            key={i} 
            onClick={() => setFilter(cat.label)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full border transition-all duration-500 ${filter === cat.label ? 'bg-accent-gold border-accent-gold text-black shadow-[0_0_20px_rgba(212,165,116,0.3)]' : 'border-white/10 text-stone-ash hover:border-accent-gold/50'}`}
          >
            {React.cloneElement(cat.icon as React.ReactElement, { size: 14 })}
            <span className="text-[10px] uppercase tracking-widest font-bold">{cat.label}</span>
          </button>
        ))}
      </div>

      <div ref={containerRef} className="flex flex-nowrap overflow-x-auto gap-8 px-10 pb-12 scrollbar-hide snap-x min-h-[550px]">
        {filteredItems.map((item) => (
          <div key={item.id} className="snap-center">
            <MenuItem item={item} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
