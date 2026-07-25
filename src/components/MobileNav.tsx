import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Dumbbell, CreditCard, ShoppingBag, Menu, X, Users, Phone } from 'lucide-react';
import { useRoute, Link } from '../hooks/useRoute';
import type { Route } from '../hooks/useRoute';

const bottomNavItems: { label: string; to: Route; icon: React.ReactNode }[] = [
  { label: 'Inicio', to: '/', icon: <Home size={22} strokeWidth={1.5} /> },
  { label: 'Clases', to: '/servicios', icon: <Dumbbell size={22} strokeWidth={1.5} /> },
  { label: 'Planes', to: '/planes', icon: <CreditCard size={22} strokeWidth={1.5} /> },
  { label: 'Tienda', to: '/tienda', icon: <ShoppingBag size={22} strokeWidth={1.5} /> },
];

const drawerLinks: { label: string; to: Route; icon: React.ReactNode }[] = [
  { label: 'Nosotros', to: '/nosotros', icon: <Users size={20} strokeWidth={1.5} /> },
  { label: 'Contacto', to: '/contacto', icon: <Phone size={20} strokeWidth={1.5} /> },
];

export default function MobileNav() {
  const { route } = useRoute();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [route]);

  return (
    <>
      {/* Bottom Navigation Bar */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: visible ? 0 : 100 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="fixed bottom-0 left-0 w-full z-50 md:hidden bg-surface/95 backdrop-blur-md border-t border-white/10"
      >
        <div className="flex items-center justify-between h-[72px] px-1 max-w-md mx-auto">
          {bottomNavItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`relative flex-1 flex flex-col items-center justify-center gap-1.5 transition-colors ${
                route === item.to ? 'text-volt' : 'text-concrete'
              }`}
            >
              {route === item.to && (
                <motion.div
                  layoutId="mobileNavPill"
                  className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-volt rounded-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              {item.icon}
              <span className="text-[9px] font-bold uppercase tracking-wider">{item.label}</span>
            </Link>
          ))}

          {/* Menu Button */}
          <button
            onClick={() => setDrawerOpen(true)}
            className={`relative flex-1 flex flex-col items-center justify-center gap-1.5 transition-colors ${
              drawerOpen ? 'text-volt' : 'text-concrete'
            }`}
          >
            <Menu size={22} strokeWidth={1.5} />
            <span className="text-[9px] font-bold uppercase tracking-wider">Menú</span>
          </button>
        </div>
      </motion.div>

      {/* Drawer Overlay */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[60] bg-asphalt/70 backdrop-blur-sm md:hidden"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed bottom-0 left-0 w-full z-[70] bg-surface border-t border-white/10 rounded-t-2xl md:hidden"
            >
              <div className="p-6 pb-24">
                <div className="flex items-center justify-between mb-8">
                  <span className="font-heading font-black text-lg uppercase tracking-tighter">
                    TITANIUM <span className="text-volt">FORGE</span>
                  </span>
                  <button onClick={() => setDrawerOpen(false)} className="text-concrete hover:text-white transition-colors">
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-2">
                  {drawerLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex items-center gap-4 px-4 py-4 rounded-lg transition-colors ${
                        route === item.to
                          ? 'bg-volt/10 text-volt border border-volt/20'
                          : 'text-white hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      {item.icon}
                      <span className="font-bold uppercase text-sm tracking-widest">{item.label}</span>
                    </Link>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-xs text-concrete uppercase tracking-widest font-bold mb-4">Redes Sociales</p>
                  <div className="flex items-center gap-4">
                    <a href="https://www.facebook.com/kindevec/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center border border-white/20 text-concrete hover:bg-volt hover:border-volt hover:text-white transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                    </a>
                    <a href="https://www.instagram.com/kindevx/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center border border-white/20 text-concrete hover:bg-volt hover:border-volt hover:text-white transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                    </a>
                    <a href="https://wa.me/593991952889?text=Hola,%20vengo%20desde%20su%20sitio%20web" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center border border-white/20 text-concrete hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
