import { Instagram, MapPin } from 'lucide-react';
import { Link } from '../hooks/useRoute';
import type { Route } from '../hooks/useRoute';

const navItems: { label: string; to: Route }[] = [
  { label: 'Inicio', to: '/' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Servicios y Clases', to: '/servicios' },
  { label: 'Planes', to: '/planes' },
  { label: 'Tienda', to: '/tienda' },
  { label: 'Contacto', to: '/contacto' },
];

export default function Footer() {
  return (
    <footer className="bg-asphalt pt-20 pb-24 md:pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="sm:col-span-2 lg:col-span-2">
          <Link to="/" className="flex items-center gap-3 mb-6">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-volt" strokeWidth="2.5">
              <path d="M12 4C9 4 7 6 7 9V12H17V9C17 6 15 4 12 4Z" strokeLinejoin="round"/>
              <path d="M6 12C4 12 3 13 3 15C3 19 7 21 12 21C17 21 21 19 21 15C21 13 20 12 18 12H6Z" fill="currentColor" fillOpacity="0.2"/>
            </svg>
            <span className="font-heading font-black text-2xl tracking-tighter uppercase">
              TITANIUM <span className="text-volt">FORGE</span>
            </span>
          </Link>
          <p className="text-concrete font-medium max-w-sm text-sm md:text-base leading-relaxed">
            El único box donde el dolor se convierte en poder. No aceptamos excusas, solo compromiso total. Forjamos máquinas.
          </p>
          <div className="flex items-center gap-4 mt-8">
            <a href="https://www.facebook.com/kindevec/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center border border-white/20 text-white hover:bg-volt hover:border-volt hover:text-white transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://www.instagram.com/kindevx/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center border border-white/20 text-white hover:bg-volt hover:border-volt hover:text-white transition-all">
              <Instagram size={20} strokeWidth={2} />
            </a>
            <a href="https://wa.me/593991952889?text=Hola,%20vengo%20desde%20su%20sitio%20web" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center border border-white/20 text-white hover:bg-volt hover:border-volt hover:text-white transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-heading font-black text-lg uppercase tracking-wide mb-6 text-white">Navegación</h4>
          <ul className="space-y-4">
            {navItems.map(item => (
              <li key={item.to}>
                <Link to={item.to} className="text-concrete hover:text-volt font-bold uppercase text-xs tracking-widest transition-colors">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-black text-lg uppercase tracking-wide mb-6 text-white">Ubicación</h4>
          <div className="flex items-start gap-3 text-concrete text-sm font-medium leading-relaxed">
            <MapPin className="w-5 h-5 text-volt shrink-0" />
            <p>Sector Industrial Sur,<br/>Bodega 4, Ciudad.<br/><span className="text-xs mt-2 block opacity-70">(Donde los débiles no entran)</span></p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-[10px] text-concrete uppercase font-bold tracking-widest text-center md:text-left">
          &copy; 2026 Titanium Forge. Todos los derechos reservados.
        </div>
        <div className="text-[10px] text-concrete uppercase font-bold tracking-widest text-center md:text-right">
          Desarrollado por <span className="text-volt">kindev</span>
        </div>
      </div>
    </footer>
  );
}
