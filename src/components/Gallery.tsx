import { motion } from 'motion/react';

const tags = [
  "LIMITLESS ENERGY",
  "HIGH INTENSITY",
  "TITANIUM PRIDE",
  "FORGE YOUR BODY",
  "NO EXCUSES",
  "PURE STRENGTH"
];

export default function Gallery() {
  return (
    <section className="bg-asphalt overflow-hidden border-t border-white/5">
      <div className="h-24 md:h-32 bg-surface flex items-center overflow-hidden whitespace-nowrap group border-b border-white/5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
          className="flex gap-8 md:gap-16 w-max"
        >
          {/* Double array to create seamless loop */}
          {[...tags, ...tags].map((tag, index) => (
            <div 
              key={index} 
              className="flex items-center gap-4 md:gap-6 cursor-pointer grayscale hover:grayscale-0 transition-all duration-300 opacity-50 hover:opacity-100"
            >
              <div className="w-12 h-8 md:w-16 md:h-12 bg-concrete"></div>
              <span className="font-black text-3xl md:text-5xl uppercase tracking-tighter text-transparent" style={{ WebkitTextStroke: '1px white' }}>{tag}</span>
            </div>
          ))}
        </motion.div>
      </div>
      
      <div className="relative max-w-full py-32 md:py-48 text-center overflow-hidden border-y border-white/5">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2000" alt="Training" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-asphalt/60"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-transparent to-asphalt"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <blockquote className="text-3xl md:text-5xl lg:text-6xl font-black text-white max-w-5xl mx-auto leading-[1.1] uppercase tracking-tighter drop-shadow-2xl">
            "NO VENGAS A BUSCAR COMODIDAD. <span className="text-volt">AQUÍ SE VIENE A SUFRIR</span>, A ROMPER LÍMITES Y A RENACER MÁS FUERTE."
          </blockquote>
          <p className="mt-8 text-concrete font-bold uppercase tracking-widest text-sm md:text-base drop-shadow-md">— El Equipo Titanium</p>
        </div>
      </div>

      <div className="w-full bg-surface border-t border-white/5 p-4 md:p-8">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <div className="col-span-1 sm:col-span-2 md:col-span-2 row-span-2 relative group overflow-hidden border border-white/5 bg-[#1A1A1A]">
            <div className="absolute inset-0 bg-asphalt/50 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
            <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200" alt="Titanium Workout" className="w-full h-full object-cover grayscale mix-blend-luminosity group-hover:grayscale-0 group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-700 aspect-square md:aspect-auto md:h-[600px]" referrerPolicy="no-referrer" />
          </div>
          <div className="col-span-1 relative group overflow-hidden border border-white/5 bg-[#1A1A1A]">
             <div className="absolute inset-0 bg-asphalt/50 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
             <img src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800" alt="Titanium Workout" className="w-full h-full object-cover grayscale mix-blend-luminosity group-hover:grayscale-0 group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-700 aspect-square" referrerPolicy="no-referrer" />
          </div>
          <div className="col-span-1 relative group overflow-hidden border border-white/5 bg-[#1A1A1A]">
             <div className="absolute inset-0 bg-asphalt/50 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
             <img src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=800" alt="Titanium Workout" className="w-full h-full object-cover grayscale mix-blend-luminosity group-hover:grayscale-0 group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-700 aspect-square" referrerPolicy="no-referrer" />
          </div>
          <div className="col-span-1 sm:col-span-2 md:col-span-2 relative group overflow-hidden border border-white/5 bg-[#1A1A1A]">
             <div className="absolute inset-0 bg-asphalt/50 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
             <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1200" alt="Titanium Workout" className="w-full h-full object-cover grayscale mix-blend-luminosity group-hover:grayscale-0 group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-700 aspect-[2/1] md:aspect-auto md:h-full" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </section>
  );
}
