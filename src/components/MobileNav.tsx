import { Home, Dumbbell, Users, CreditCard, Share2 } from 'lucide-react';

export default function MobileNav() {
  return (
    <div className="fixed bottom-0 left-0 w-full z-50 md:hidden bg-surface/95 backdrop-blur-md border-t border-white/10 pb-safe">
      <div className="flex items-center justify-between h-[72px] px-2 sm:px-6 max-w-md mx-auto">
        <a href="#inicio" className="flex-1 flex flex-col items-center justify-center gap-1.5 text-concrete hover:text-white active:text-volt transition-colors">
          <Home size={22} strokeWidth={1.5} className="active:scale-90 transition-transform" />
          <span className="text-[9px] font-bold uppercase tracking-wider">Inicio</span>
        </a>
        <a href="#clases" className="flex-1 flex flex-col items-center justify-center gap-1.5 text-concrete hover:text-white active:text-volt transition-colors">
          <Dumbbell size={22} strokeWidth={1.5} className="active:scale-90 transition-transform" />
          <span className="text-[9px] font-bold uppercase tracking-wider">Clases</span>
        </a>
        <a href="#entrenadores" className="flex-1 flex flex-col items-center justify-center gap-1.5 text-concrete hover:text-white active:text-volt transition-colors">
          <Users size={22} strokeWidth={1.5} className="active:scale-90 transition-transform" />
          <span className="text-[9px] font-bold uppercase tracking-wider">Staff</span>
        </a>
        <a href="#membresías" className="flex-1 flex flex-col items-center justify-center gap-1.5 text-concrete hover:text-white active:text-volt transition-colors">
          <CreditCard size={22} strokeWidth={1.5} className="active:scale-90 transition-transform" />
          <span className="text-[9px] font-bold uppercase tracking-wider">Planes</span>
        </a>
        <a href="#redes" className="flex-1 flex flex-col items-center justify-center gap-1.5 text-concrete hover:text-white active:text-volt transition-colors">
          <Share2 size={22} strokeWidth={1.5} className="active:scale-90 transition-transform" />
          <span className="text-[9px] font-bold uppercase tracking-wider">Redes</span>
        </a>
      </div>
    </div>
  );
}

