import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight, ExternalLink, ArrowLeftRight } from 'lucide-react';
import { motion } from 'motion/react';

const testimonials = [
  {
    name: "Michael R.",
    role: "BMW M3 Owner",
    text: "I was about to sell my car because the paint looked so faded. After the ceramic coating package, it looks better than when I bought it new! Absolutely incredible work.",
    stars: 5,
    avatar: "https://i.pravatar.cc/150?img=11"
  },
  {
    name: "Sarah J.",
    role: "Tesla Model Y Owner",
    text: "The interior detailing is magic. They removed coffee stains I thought were permanent. The car smells fresh and feels premium again. Highly recommended!",
    stars: 5,
    avatar: "https://i.pravatar.cc/150?img=5"
  },
  {
    name: "David K.",
    role: "Fleet Manager",
    text: "Consistent quality every time. I bring my fleet here monthly. The attention to detail on the rims and undercarriage is something other places miss.",
    stars: 4.5,
    avatar: "https://i.pravatar.cc/150?img=3"
  }
];

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1000&auto=format&fit=crop", title: "Wheel Detailing" },
  { src: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=1000&auto=format&fit=crop", title: "Engine Bay" },
  { src: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?q=80&w=1000&auto=format&fit=crop", title: "Headlight Restore" },
  { src: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=1000&auto=format&fit=crop", title: "Snow Foam Wash" },
];

function BeforeAfterCard({ before, after, title, description }: { before: string, after: string, title: string, description: string }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    setSliderPosition((x / rect.width) * 100);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    setSliderPosition((x / rect.width) * 100);
  };

  return (
    <div className="group relative overflow-hidden rounded-xl bg-slate-100 shadow-xl transition-all hover:shadow-2xl">
      <div 
        className="relative aspect-[4/3] w-full cursor-col-resize select-none"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
        onTouchMove={handleTouchMove}
      >
        <div className="absolute inset-0 w-full h-full bg-slate-300">
          <img src={after} alt="After" className="h-full w-full object-cover" />
        </div>
        <div 
          className="absolute inset-y-0 left-0 overflow-hidden border-r-4 border-white/80 bg-slate-400"
          style={{ width: `${sliderPosition}%` }}
        >
          <img src={before} alt="Before" className="absolute left-0 top-0 h-full max-w-none w-[100vw] md:w-[45vw] lg:w-[35vw] object-cover" />
        </div>
        <div 
          className="absolute inset-y-0 flex items-center justify-center pointer-events-none"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary shadow-xl ring-4 ring-black/5">
            <ArrowLeftRight className="h-5 w-5" />
          </div>
        </div>
        <div className="absolute bottom-4 left-4 rounded bg-black/60 px-3 py-1 text-xs font-bold text-white backdrop-blur-md uppercase tracking-wider pointer-events-none">Before</div>
        <div className="absolute bottom-4 right-4 rounded bg-primary px-3 py-1 text-xs font-bold text-white backdrop-blur-md uppercase tracking-wider pointer-events-none">After</div>
      </div>
      <div className="p-6 bg-white">
        <h4 className="text-xl font-bold text-slate-900">{title}</h4>
        <p className="mt-2 text-sm text-slate-500">{description}</p>
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative overflow-hidden py-16 md:py-24 bg-slate-50">
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-primary/5 to-transparent"></div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            See the <span className="text-primary">Detailing Mafia</span> Difference
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Witness the stunning transformations. From dusty and dull to glossy and showroom-ready, our attention to detail is unmatched.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              Before & After Transformations
            </h3>
            <div className="flex gap-2">
              <button className="rounded-lg bg-primary/10 px-4 py-2 text-sm font-bold text-primary hover:bg-primary/20">Exterior</button>
              <button className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">Interior</button>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <BeforeAfterCard 
              before="https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1000&auto=format&fit=crop"
              after="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1000&auto=format&fit=crop"
              title="Full Exterior Ceramic Coating"
              description="Restored paint depth and added 5-year protection shield with ultimate hydrophobic properties."
            />
            <BeforeAfterCard 
              before="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1000&auto=format&fit=crop"
              after="https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=1000&auto=format&fit=crop"
              title="Premium Leather Restoration"
              description="Deep clean, stain removal, and conditioning for supple leather that looks and smells like new."
            />
          </div>

          <div className="mt-16">
            <h3 className="mb-8 text-xl font-bold text-slate-900 border-l-4 border-primary pl-4">More Recent Work</h3>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {galleryImages.map((img, idx) => (
                <div key={idx} className="group relative aspect-square overflow-hidden rounded-xl bg-slate-200">
                  <img src={img.src} alt={img.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-4">
                    <div className="text-white text-sm font-bold uppercase tracking-widest">{img.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-16 text-center">
            <div className="mb-4 inline-flex items-center gap-1 rounded-full bg-primary/20 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary ring-1 ring-inset ring-primary/40">
              <Star className="h-4 w-4 fill-current" />
              The Gold Standard
            </div>
            <h2 className="text-3xl font-black text-white sm:text-5xl uppercase italic tracking-tight">Client <span className="text-primary">Testimonials</span></h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((t, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col rounded-2xl bg-slate-800/50 p-8 shadow-2xl ring-1 ring-white/10 transition-all hover:-translate-y-2 hover:bg-slate-800 hover:ring-primary/50 group"
              >
                <div className="mb-6 flex items-center gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-5 w-5 ${i < Math.floor(t.stars) ? "fill-current" : "opacity-30"}`} />
                  ))}
                </div>
                <p className="mb-8 flex-1 text-lg leading-relaxed text-slate-300 italic">"{t.text}"</p>
                <div className="mt-auto flex items-center gap-4 border-t border-slate-700/50 pt-6">
                  <img src={t.avatar} alt={t.name} className="h-12 w-12 rounded-full object-cover ring-2 ring-primary" />
                  <div>
                    <h4 className="text-base font-bold text-white">{t.name}</h4>
                    <p className="text-xs text-primary font-bold uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 flex justify-center">
            <button className="flex items-center gap-3 rounded-full border border-slate-700 bg-white/5 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-white hover:text-slate-900 shadow-xl">
              <span>Read All 450+ Reviews on Google</span>
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-primary p-8 md:p-14 shadow-2xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10 relative overflow-hidden">
            <div className="max-w-2xl relative z-10">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-4 uppercase italic">Ready for the <span className="underline decoration-white/30 underline-offset-8">Mafia Touch?</span></h2>
              <p className="text-blue-100 text-xl font-medium">Book your appointment today and experience the Detailing Mafia premium service.</p>
            </div>
            <Link to="/booking" className="relative z-10 shrink-0 rounded-xl bg-white text-primary hover:bg-slate-100 font-black py-4 px-10 text-lg shadow-2xl transition-all hover:scale-105 active:scale-95 uppercase tracking-wide">
              Book Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
