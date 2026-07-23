import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export default function Header({ onLoginClick }: { onLoginClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 border-b border-white/5 backdrop-blur-md ${
        scrolled ? 'bg-asphalt/90' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-volt sm:w-[32px] sm:h-[32px]" strokeWidth="2.5">
            <path d="M12 4C9 4 7 6 7 9V12H17V9C17 6 15 4 12 4Z" strokeLinejoin="round"/>
            <path d="M6 12C4 12 3 13 3 15C3 19 7 21 12 21C17 21 21 19 21 15C21 13 20 12 18 12H6Z" fill="currentColor" fillOpacity="0.2"/>
          </svg>
          <span className="font-heading font-black text-xl sm:text-2xl tracking-tighter uppercase whitespace-nowrap">
            TITANIUM <span className="text-volt">FORGE</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-8">
            {['INICIO', 'CLASES', 'ENTRENADORES', 'MEMBRESÍAS', 'REDES'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="uppercase font-bold text-xs tracking-widest text-concrete hover:text-white border-b-2 border-transparent hover:border-volt transition-colors py-1"
              >
                {item}
              </a>
            ))}
          </nav>
          <button
            onClick={onLoginClick}
            className="uppercase font-bold text-[10px] sm:text-xs tracking-widest bg-volt text-asphalt px-3 py-1.5 sm:px-4 sm:py-2 hover:bg-white transition-colors sm:ml-4 shadow-[2px_2px_0px_#FFFFFF] hover:shadow-[4px_4px_0px_#FFFFFF] hover:-translate-y-0.5 active:translate-y-0 active:shadow-none whitespace-nowrap"
          >
            INGRESAR
          </button>
        </div>
      </div>
    </motion.header>
  );
}
