import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const memberships = [
  {
    name: 'BÁSICO',
    price: '50€',
    period: '/mes',
    features: ['3 días por semana', 'WODs Programados', 'Locker estándar', 'App de rutinas (Básica)'],
    isPopular: false,
  },
  {
    name: 'PRO FORGE',
    price: '85€',
    period: '/mes',
    features: ['Acceso Ilimitado', 'Open Box', 'App de Seguimiento', 'Locker Premium'],
    isPopular: true,
  },
  {
    name: 'ELITE',
    price: '120€',
    period: '/mes',
    features: ['Acceso Ilimitado', 'Coaching Personalizado', 'Nutrición Deportiva', 'Fisioterapia Mensual'],
    isPopular: false,
  },
];

export default function Pricing() {
  return (
    <section id="membresías" className="py-24 bg-surface relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center md:text-left mb-16 flex flex-col md:flex-row justify-between md:items-end gap-6">
          <div>
            <h2 className="text-xs uppercase tracking-[0.2em] mb-4 text-concrete font-bold">Membresías Titanium</h2>
            <h3 className="text-5xl md:text-7xl font-black text-white uppercase leading-none tracking-tighter">ELIGE TU <span className="text-volt">ARMA</span></h3>
          </div>
          <p className="text-concrete max-w-sm text-sm md:text-base leading-relaxed">
            Planes diseñados para destruir tus límites. Selecciona tu nivel de compromiso y comienza a forjar tu nueva versión.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-center max-w-6xl mx-auto">
          {memberships.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 flex flex-col h-full group transition-all duration-300
                ${plan.isPopular ? 'bg-[#1A1A1A] border-2 border-volt lg:scale-105 shadow-[0_0_30px_rgba(255,46,0,0.15)] z-10' : 'bg-asphalt border border-white/10 hover:border-volt/50'}`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3 right-6 bg-volt text-white text-[10px] px-3 py-1 font-black uppercase tracking-widest shadow-lg">
                  MÁS VENDIDO
                </div>
              )}
              
              <div className="flex justify-between items-start mb-6">
                <span className="font-black text-2xl uppercase tracking-tight">{plan.name}</span>
                <span className="text-volt font-black text-4xl">{plan.price}<span className="text-xs text-white/50 lowercase ml-1">{plan.period}</span></span>
              </div>

              <ul className="space-y-4 flex-1 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300 text-sm font-medium">
                    <Check className={`w-5 h-5 shrink-0 mt-0.5 ${plan.isPopular ? 'text-volt' : 'text-concrete'}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a 
                href={`https://wa.me/593991952889?text=Hola,%20estoy%20interesado%20en%20el%20plan%20${encodeURIComponent(plan.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-auto w-full py-4 uppercase font-black text-sm tracking-widest transition-all text-center block
                ${plan.isPopular 
                  ? 'bg-volt text-white hover:brightness-110 shadow-[4px_4px_0px_#FFFFFF]' 
                  : 'bg-transparent border border-white/20 text-white hover:bg-white hover:text-asphalt'}`}
              >
                {plan.isPopular ? 'Suscribirse Ahora' : 'Elegir Plan'}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
