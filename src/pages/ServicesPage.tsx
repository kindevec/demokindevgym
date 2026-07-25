import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';

const disciplines = [
  {
    id: 'crossfit',
    name: 'CrossFit',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    level: 'Avanzado',
    description: 'Entrenamiento de alta intensidad que combina halterofilia, gimnasia y cardio.'
  },
  {
    id: 'musculacion',
    name: 'Musculación',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800',
    level: 'Todos',
    description: 'Desarrolla fuerza y masa muscular con equipamiento de primer nivel.'
  },
  {
    id: 'zumba',
    name: 'Zumba',
    image: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?auto=format&fit=crop&q=80&w=800',
    level: 'Principiante',
    description: 'Diviértete y quema calorías bailando al ritmo de la mejor música.'
  },
  {
    id: 'yoga',
    name: 'Yoga',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    level: 'Principiante',
    description: 'Mejora tu flexibilidad, postura y paz mental a través de movimientos conscientes.'
  },
  {
    id: 'boxeo',
    name: 'Boxeo',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=800',
    level: 'Intermedio',
    description: 'Técnica, resistencia y agilidad. Aprende a golpear como un profesional.'
  },
  {
    id: 'nutricion',
    name: 'Asesoría Nutricional',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800',
    level: 'Todos',
    description: 'Planes de alimentación personalizados para maximizar tus resultados.'
  }
];

const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const times = ['6:00', '7:00', '8:00', '9:00', '17:00', '18:00', '19:00'];

const schedule: Record<string, Record<string, string>> = {
  '6:00': { Lunes: 'CrossFit', Miércoles: 'CrossFit', Viernes: 'CrossFit' },
  '7:00': { Lunes: 'Musculación', Martes: 'Musculación', Miércoles: 'Musculación', Jueves: 'Musculación', Viernes: 'Musculación', Sábado: 'Musculación' },
  '8:00': { Martes: 'Yoga', Jueves: 'Yoga' },
  '9:00': { Martes: 'Zumba', Jueves: 'Zumba', Sábado: 'Zumba' },
  '17:00': { Lunes: 'CrossFit', Miércoles: 'CrossFit', Viernes: 'CrossFit' },
  '18:00': { Martes: 'Boxeo', Jueves: 'Boxeo' },
  '19:00': { Lunes: 'Musculación', Martes: 'Musculación', Miércoles: 'Musculación', Jueves: 'Musculación', Viernes: 'Musculación' },
};

export default function ServicesPage() {
  const [activeDay, setActiveDay] = useState('Lunes');

  return (
    <>
      {/* 1. Page Hero Banner */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2000"
            alt="Gym Services Hero"
            className="w-full h-full object-cover object-center grayscale contrast-125 mix-blend-luminosity opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/80 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-asphalt via-transparent to-asphalt z-10" />
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center mt-16">
          <ScrollReveal direction="up" distance={30}>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase leading-none tracking-tighter mb-6">
              SERVICIOS Y <span className="text-volt">CLASES</span>
            </h1>
            <p className="font-body text-concrete text-lg md:text-xl max-w-2xl mx-auto font-medium">
              Descubre todas las disciplinas que te llevarán al siguiente nivel.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Catálogo de Disciplinas */}
      <section className="bg-surface py-24 border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <SectionHeading 
              subtitle="Lo Que Ofrecemos"
              title="NUESTRAS"
              highlight="DISCIPLINAS"
              align="center"
            />
          </ScrollReveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {disciplines.map((discipline, index) => {
              const delay = index * 80;
              
              let badgeColor = '';
              switch (discipline.level) {
                case 'Avanzado':
                  badgeColor = 'bg-volt text-white border-transparent';
                  break;
                case 'Principiante':
                  badgeColor = 'bg-transparent text-white border border-concrete';
                  break;
                case 'Todos':
                default:
                  badgeColor = 'bg-white text-asphalt border-transparent';
                  break;
              }

              return (
                <ScrollReveal key={discipline.id} delay={delay} direction="up">
                  <div className="group bg-[#1A1A1A] border border-white/5 rounded-none overflow-hidden hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(255,46,0,0.15)] transition-all duration-300 h-full flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img 
                        src={discipline.image} 
                        alt={discipline.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale contrast-125 mix-blend-luminosity group-hover:grayscale-0 group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-700"
                      />
                      <div className="absolute top-4 right-4 z-10">
                        <span className={`text-[10px] px-3 py-1 font-black uppercase tracking-widest ${badgeColor}`}>
                          {discipline.level}
                        </span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] to-transparent opacity-80" />
                    </div>
                    
                    <div className="p-8 flex-grow flex flex-col">
                      <h3 className="font-heading text-2xl font-bold text-white uppercase tracking-wider mb-4">
                        {discipline.name}
                      </h3>
                      <p className="font-body text-concrete text-sm leading-relaxed mb-6 flex-grow">
                        {discipline.description}
                      </p>
                      <button className="text-volt font-heading font-black text-xs uppercase tracking-[0.2em] self-start group-hover:translate-x-2 transition-transform flex items-center gap-2">
                        Ver Detalles
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Horario Semanal Interactivo */}
      <section className="bg-asphalt py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <SectionHeading 
              subtitle="Planifica Tu Semana"
              title="HORARIO DE"
              highlight="CLASES"
              align="center"
            />
          </ScrollReveal>

          {/* Desktop Schedule */}
          <div className="mt-16 hidden lg:block overflow-x-auto">
            <ScrollReveal delay={100} direction="up">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr>
                    <th className="p-4 border border-white/10 bg-surface text-concrete font-heading uppercase text-sm tracking-wider w-24 text-center">Hora</th>
                    {days.map(day => (
                      <th key={day} className="p-4 border border-white/10 bg-surface text-white font-heading uppercase text-sm tracking-wider text-center">
                        {day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {times.map((time, idx) => (
                    <tr key={time} className="group hover:bg-surface/50 transition-colors">
                      <td className="p-4 border border-white/10 text-volt font-heading font-bold text-lg text-center whitespace-nowrap">
                        {time}
                      </td>
                      {days.map(day => {
                        const className = schedule[time][day];
                        return (
                          <td key={`${time}-${day}`} className="p-4 border border-white/10 text-center relative group/cell">
                            {className ? (
                              <div className="bg-surface border border-white/5 py-3 px-2 rounded-sm cursor-pointer hover:border-volt/50 hover:bg-volt/10 transition-colors flex items-center justify-center">
                                <span className="font-heading font-bold text-white uppercase text-sm tracking-wider">
                                  {className}
                                </span>
                              </div>
                            ) : (
                              <span className="text-white/5">-</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollReveal>
          </div>

          {/* Mobile/Tablet Schedule */}
          <div className="mt-12 lg:hidden">
            <ScrollReveal delay={100} direction="up">
              <div className="flex overflow-x-auto pb-4 gap-2 snap-x hide-scrollbar">
                {days.map(day => (
                  <button
                    key={day}
                    onClick={() => setActiveDay(day)}
                    className={`snap-start shrink-0 px-6 py-3 font-heading font-bold uppercase text-sm tracking-wider transition-all border-b-2 ${
                      activeDay === day 
                        ? 'text-volt border-volt bg-volt/5' 
                        : 'text-concrete border-transparent hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>

              <div className="mt-8 relative min-h-[400px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDay}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    {times.map(time => {
                      const className = schedule[time][activeDay];
                      if (!className) return null;
                      
                      return (
                        <div key={time} className="flex bg-surface border border-white/5 p-4 items-center gap-6 rounded-sm">
                          <div className="text-volt font-heading font-bold text-xl min-w-[70px]">
                            {time}
                          </div>
                          <div className="h-10 w-px bg-white/10" />
                          <div>
                            <h4 className="font-heading font-bold text-white uppercase text-lg tracking-wider mb-1">
                              {className}
                            </h4>
                            <p className="font-body text-xs text-concrete">
                              Con Instructor
                            </p>
                          </div>
                        </div>
                      );
                    })}
                    
                    {/* Fallback if day has no classes */}
                    {times.every(time => !schedule[time][activeDay]) && (
                      <div className="p-8 text-center border border-white/5 border-dashed bg-surface/50 text-concrete font-body">
                        No hay clases programadas para este día.
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </section>
    </>
  );
}
