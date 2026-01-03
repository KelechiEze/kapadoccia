
import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Clock, Phone, Mail, Navigation, ChevronLeft, Clock4, ChevronUp, ChevronDown } from 'lucide-react';
import { gsap } from 'gsap';

const ReservationMap: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    guests: '2',
    date: '',
    time: '19:00',
    request: ''
  });

  // Split time for custom picker
  const [hour, setHour] = useState(19);
  const [minute, setMinute] = useState(0);

  useEffect(() => {
    const formattedTime = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    setFormData(prev => ({ ...prev, time: formattedTime }));
  }, [hour, minute]);

  const resetForm = () => {
    setStep(1);
    setFormData({
      guests: '2',
      date: '',
      time: '19:00',
      request: ''
    });
    setHour(19);
    setMinute(0);
  };

  const handleComplete = () => {
    alert(`Ritual Confirmed!\n\nChamber for ${formData.guests} on ${formData.date} at ${formData.time}.\n\nThe shadows await you.`);
    resetForm();
  };

  // Custom Time Picker Logic
  const incrementHour = () => setHour(h => (h >= 23 ? 0 : h + 1));
  const decrementHour = () => setHour(h => (h <= 0 ? 23 : h - 1));
  const incrementMin = () => setMinute(m => (m >= 45 ? 0 : m + 15));
  const decrementMin = () => setMinute(m => (m <= 0 ? 45 : m - 15));

  return (
    <section id="reservations" className="py-24 bg-stone-sand dark:bg-[#0d0d0d] overflow-hidden transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left: Interactive Map/Info */}
          <div className="flex-1 w-full order-2 lg:order-1">
            <div className="relative group">
              <div className="absolute -inset-4 bg-accent-gold/10 blur-2xl group-hover:bg-accent-gold/20 transition-all duration-700" />
              <div className="relative bg-white dark:bg-[#1a1a1a] p-1 border border-black/5 dark:border-white/5 rounded-sm overflow-hidden shadow-2xl transition-colors duration-500">
                <div className="aspect-video w-full transition-opacity opacity-100">
                   <iframe 
                      title="location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7175249635777!2d3.424177314770176!3d6.430263695347683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf53280e49539%3A0x7d206812867f626b!2sVictoria%20Island%2C%20Lagos!5e0!3m2!1sen!2sng!4v1625000000000!5m2!1sen!2sng"
                      width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                    />
                </div>
                <div className="p-8 grid sm:grid-cols-2 gap-8 bg-white dark:bg-[#1a1a1a] transition-colors duration-500">
                   <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <MapPin className="text-accent-gold mt-1" size={18} />
                        <div>
                           <p className="text-[10px] uppercase tracking-widest text-accent-gold mb-1">Our Lair</p>
                           <p className="text-earth-warm dark:text-stone-sand font-header text-sm">42 Cave Ridge, Victoria Island<br/>Lagos, Nigeria</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <Clock className="text-accent-gold mt-1" size={18} />
                        <div>
                           <p className="text-[10px] uppercase tracking-widest text-accent-gold mb-1">Rituals</p>
                           <p className="text-earth-warm dark:text-stone-sand font-header text-sm">Mon-Sun: 18:00 - 02:00<br/>Midnight Feast: Sat-Sun</p>
                        </div>
                      </div>
                   </div>
                   <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <Phone className="text-accent-gold mt-1" size={18} />
                        <div>
                           <p className="text-[10px] uppercase tracking-widest text-accent-gold mb-1">Summon Us</p>
                           <p className="text-earth-warm dark:text-stone-sand font-header text-sm">+234 (0) 800 GROTTO</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <Navigation className="text-accent-gold mt-1" size={18} />
                        <div>
                           <p className="text-[10px] uppercase tracking-widest text-accent-gold mb-1">Arrival</p>
                           <p className="text-earth-warm dark:text-stone-sand font-header text-sm">Boat shuttle available from Jetty A</p>
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Reservation Flow */}
          <div className="flex-1 w-full order-1 lg:order-2">
            <div className="mb-10">
              <h2 className="font-accent text-accent-gold tracking-[0.5em] uppercase text-sm mb-6">Reservation</h2>
              <h1 className="font-header text-5xl md:text-6xl text-[#0d0d0d] dark:text-stone-sand">Secure your <span className="italic">Chamber</span></h1>
            </div>

            <div className="bg-white/80 dark:bg-[#1a1a1a]/50 backdrop-blur-md p-8 md:p-12 border border-black/5 dark:border-earth-warm/20 relative rounded-sm min-h-[550px] flex flex-col justify-between transition-colors duration-500">
              {/* Progress Bar */}
              <div className="absolute top-0 left-0 h-1 bg-accent-gold transition-all duration-500 rounded-t-sm" style={{ width: `${(step / 4) * 100}%` }} />
              
              <div className="flex-1 flex flex-col justify-center">
                {step === 1 && (
                  <div className="animate-in fade-in slide-in-from-right-10 duration-500">
                    <label className="font-accent text-accent-gold uppercase text-[10px] tracking-widest mb-10 block text-center">Stage 1: How many guests?</label>
                    <div className="grid grid-cols-4 gap-4">
                      {['1', '2', '4', '6+'].map(n => (
                        <button 
                          key={n}
                          onClick={() => { setFormData({...formData, guests: n}); setStep(2); }}
                          className={`py-8 border transition-all font-header text-2xl rounded-sm ${formData.guests === n ? 'bg-accent-gold text-black border-accent-gold shadow-[0_0_15px_rgba(212,165,116,0.3)]' : 'border-black/10 dark:border-white/10 text-earth-leather dark:text-stone-ash hover:border-accent-gold/40'}`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                    <p className="mt-8 text-center text-[10px] text-earth-leather dark:text-stone-ash/40 uppercase tracking-widest italic">A seat at the table of antiquity</p>
                  </div>
                )}

                {step === 2 && (
                  <div className="animate-in fade-in slide-in-from-right-10 duration-500 text-center">
                    <label className="font-accent text-accent-gold uppercase text-[10px] tracking-widest mb-10 block">Stage 2: Choose your moon phase (Date)</label>
                    <input 
                      type="date" 
                      className="w-full bg-transparent border-b border-black/20 dark:border-earth-warm/50 text-[#0d0d0d] dark:text-stone-sand py-4 text-3xl focus:outline-none focus:border-accent-gold transition-colors text-center font-header appearance-none"
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      value={formData.date}
                    />
                    <div className="flex flex-col gap-4 mt-12">
                      <button 
                        onClick={() => setStep(3)} 
                        disabled={!formData.date}
                        className={`w-full py-4 bg-accent-gold text-black uppercase tracking-widest text-[10px] font-bold shadow-[0_0_20px_rgba(212,165,116,0.2)] ${!formData.date && 'opacity-50 cursor-not-allowed'}`}
                      >
                        Next Chamber
                      </button>
                      <button 
                        onClick={() => setStep(1)} 
                        className="flex items-center justify-center gap-2 text-earth-leather dark:text-stone-ash hover:text-accent-gold transition-colors uppercase tracking-widest text-[10px]"
                      >
                        <ChevronLeft size={14} /> Back to Guests
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="animate-in fade-in slide-in-from-right-10 duration-500 text-center">
                    <label className="font-accent text-accent-gold uppercase text-[10px] tracking-widest mb-10 block">Stage 3: Arrival Ritual Time</label>
                    
                    {/* Fancy Custom Time Selector */}
                    <div className="flex items-center justify-center gap-8 relative py-8 px-4 bg-black/5 dark:bg-white/5 rounded-2xl border border-black/5 dark:border-white/5 overflow-hidden">
                      <div className="absolute inset-x-0 h-16 top-1/2 -translate-y-1/2 bg-accent-gold/10 dark:bg-accent-gold/5 blur-md" />
                      
                      {/* Hour Dial */}
                      <div className="flex flex-col items-center">
                        <button onClick={decrementHour} className="p-2 text-stone-ash hover:text-accent-gold transition-colors"><ChevronUp size={20} /></button>
                        <div className="relative h-24 flex flex-col items-center justify-center">
                          <span className="text-6xl font-header text-[#0d0d0d] dark:text-stone-sand tabular-nums transition-all">
                            {hour.toString().padStart(2, '0')}
                          </span>
                        </div>
                        <button onClick={incrementHour} className="p-2 text-stone-ash hover:text-accent-gold transition-colors"><ChevronDown size={20} /></button>
                      </div>

                      <div className="text-5xl font-header text-accent-gold animate-pulse mb-2">:</div>

                      {/* Minute Dial */}
                      <div className="flex flex-col items-center">
                        <button onClick={decrementMin} className="p-2 text-stone-ash hover:text-accent-gold transition-colors"><ChevronUp size={20} /></button>
                        <div className="relative h-24 flex flex-col items-center justify-center">
                          <span className="text-6xl font-header text-[#0d0d0d] dark:text-stone-sand tabular-nums transition-all">
                            {minute.toString().padStart(2, '0')}
                          </span>
                        </div>
                        <button onClick={incrementMin} className="p-2 text-stone-ash hover:text-accent-gold transition-colors"><ChevronDown size={20} /></button>
                      </div>
                    </div>

                    <p className="mt-6 text-[10px] text-earth-leather dark:text-stone-ash/50 uppercase tracking-widest">Rituals occur between 18:00 and 02:00</p>
                    
                    <div className="flex flex-col gap-4 mt-10">
                      <button 
                        onClick={() => setStep(4)} 
                        className="w-full py-5 bg-accent-gold text-black uppercase tracking-widest text-[11px] font-bold shadow-[0_10px_30px_rgba(212,165,116,0.2)] hover:shadow-[0_15px_40px_rgba(212,165,116,0.3)] transition-all"
                      >
                        Proceed to Final Carvings
                      </button>
                      <button 
                        onClick={() => setStep(2)} 
                        className="flex items-center justify-center gap-2 text-earth-leather dark:text-stone-ash hover:text-accent-gold transition-colors uppercase tracking-widest text-[10px]"
                      >
                        <ChevronLeft size={14} /> Back to Date
                      </button>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="animate-in fade-in slide-in-from-right-10 duration-500">
                    <label className="font-accent text-accent-gold uppercase text-[10px] tracking-widest mb-10 block text-center">Stage 4: Final Carvings</label>
                    <div className="space-y-6">
                      <div className="p-5 bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 rounded-sm backdrop-blur-sm relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1 h-full bg-accent-gold scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-500" />
                        <p className="text-[10px] text-earth-leather dark:text-stone-ash/40 uppercase tracking-widest mb-2 font-bold">Summon Summary</p>
                        <p className="text-earth-warm dark:text-stone-sand font-header text-base">
                           {formData.guests} Guest(s) <span className="text-accent-gold mx-2">•</span> {formData.date} <span className="text-accent-gold mx-2">•</span> {formData.time}
                        </p>
                      </div>
                      <textarea 
                        placeholder="Special requests, allergies, or mystical occurrences..."
                        className="w-full h-32 bg-transparent border border-black/10 dark:border-white/10 text-[#0d0d0d] dark:text-stone-sand p-4 text-sm focus:outline-none focus:border-accent-gold transition-colors resize-none rounded-sm"
                        value={formData.request}
                        onChange={(e) => setFormData({...formData, request: e.target.value})}
                      />
                    </div>
                    <div className="flex flex-col gap-4 mt-8">
                      <button 
                        onClick={handleComplete}
                        className="w-full py-5 bg-accent-gold text-black uppercase tracking-widest text-[11px] font-bold shadow-[0_0_30px_rgba(212,165,116,0.4)] hover:scale-[1.02] transition-transform"
                      >
                        Complete the Ritual
                      </button>
                      <button 
                        onClick={() => setStep(3)} 
                        className="flex items-center justify-center gap-2 text-earth-leather dark:text-stone-ash hover:text-accent-gold transition-colors uppercase tracking-widest text-[10px]"
                      >
                        <ChevronLeft size={14} /> Back to Time
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="mt-12 flex items-center justify-between text-earth-leather dark:text-stone-ash/40 border-t border-black/5 dark:border-white/5 pt-6">
                <span className="text-[10px] uppercase tracking-widest font-medium">Progress through the Deep</span>
                <div className="flex gap-3">
                   {[1,2,3,4].map(s => (
                     <div 
                      key={s} 
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${s === step ? 'bg-accent-gold scale-150 shadow-[0_0_10px_rgba(212,165,116,0.5)]' : 'bg-black/10 dark:bg-white/10'}`} 
                    />
                   ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ReservationMap;
