import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useRoute, Link } from '../hooks/useRoute';
import type { Route } from '../hooks/useRoute';

const navItems: { label: string; to: Route }[] = [
  { label: 'INICIO', to: '/' },
  { label: 'NOSOTROS', to: '/nosotros' },
  { label: 'CLASES', to: '/servicios' },
  { label: 'PLANES', to: '/planes' },
  { label: 'TIENDA', to: '/tienda' },
  { label: 'CONTACTO', to: '/contacto' },
];

export default function Header({ onLoginClick }: { onLoginClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const { route } = useRoute();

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
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-white/5 backdrop-blur-md ${
        scrolled ? 'bg-asphalt/90 shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 sm:gap-3">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-volt sm:w-[32px] sm:h-[32px]" strokeWidth="2.5">
            <path d="M12 4C9 4 7 6 7 9V12H17V9C17 6 15 4 12 4Z" strokeLinejoin="round"/>
            <path d="M6 12C4 12 3 13 3 15C3 19 7 21 12 21C17 21 21 19 21 15C21 13 20 12 18 12H6Z" fill="currentColor" fillOpacity="0.2"/>
          </svg>
          <span className="font-heading font-black text-xl sm:text-2xl tracking-tighter uppercase whitespace-nowrap">
            TITANIUM <span className="text-volt">FORGE</span>
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`relative uppercase font-bold text-xs tracking-widest transition-colors py-1 ${
                  route === item.to ? 'text-white' : 'text-concrete hover:text-white'
                }`}
              >
                {item.label}
                {route === item.to && (
                  <motion.div
                    layoutId="headerActiveIndicator"
                    className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-volt"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <Link
            to="/planes"
            className="hidden md:inline-block uppercase font-bold text-[10px] sm:text-xs tracking-widest bg-volt text-white px-3 py-1.5 sm:px-5 sm:py-2.5 hover:scale-105 transition-transform ml-2 shadow-[2px_2px_0px_#FFFFFF] hover:shadow-[4px_4px_0px_#FFFFFF] whitespace-nowrap"
          >
            Comienza Hoy
          </Link>

          <button
            onClick={onLoginClick}
            className="uppercase font-bold text-[10px] sm:text-xs tracking-widest border border-white/20 text-concrete hover:text-white hover:border-white/40 px-3 py-1.5 sm:px-4 sm:py-2 transition-colors whitespace-nowrap"
          >
            Admin
          </button>
        </div>
      </div>
    </motion.header>
  );
}
