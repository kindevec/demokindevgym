import React, { useState } from 'react';
import { motion } from 'motion/react';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';
import FilterPills from '../components/FilterPills';
import Lightbox from '../components/Lightbox';

const TIMELINE = [
  { year: '2016', title: 'Fundación', description: 'Abrimos nuestras puertas con un sueño de transformar vidas.' },
  { year: '2018', title: 'Primer Campeonato', description: 'Nuestro equipo competitivo logra el oro nacional.' },
  { year: '2021', title: 'Expansión', description: 'Crecemos a 800m² con equipamiento de primer nivel.' },
  { year: '2024', title: '+500 Atletas', description: 'Una comunidad sólida y comprometida con el progreso.' },
];

const GALLERY_CATEGORIES = ['Todo', 'Peso Libre', 'Cardio', 'Vestidores', 'Exterior'];

const GALLERY_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200', category: 'Peso Libre', title: 'Zona de Pesas' },
  { url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1200', category: 'Todo', title: 'Área Principal' },
  { url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=1200', category: 'Cardio', title: 'Máquinas de Cardio' },
  { url: 'https://images.unsplash.com/photo-1554284126-aa88f224734b?auto=format&fit=crop&q=80&w=1200', category: 'Vestidores', title: 'Vestidores y Duchas' },
  { url: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=1200', category: 'Peso Libre', title: 'Bancas y Mancuernas' },
  { url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=1200', category: 'Cardio', title: 'Zona Funcional' },
  { url: 'https://images.unsplash.com/photo-1526506114620-1b5e53df4e7f?auto=format&fit=crop&q=80&w=1200', category: 'Exterior', title: 'Entrenamiento al Aire Libre' },
  { url: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&q=80&w=1200', category: 'Todo', title: 'Equipamiento' },
];

const STAFF = [
  {
    name: 'Marcus',
    role: 'HEAD COACH',
    image: 'https://images.unsplash.com/photo-1567598508481-65985588e295?auto=format&fit=crop&q=80&w=800',
    bio: 'Especialista en fuerza y acondicionamiento con más de 10 años de experiencia.'
  },
  {
    name: 'Sarah',
    role: 'WEIGHTLIFTING',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=800',
    bio: 'Ex-competidora olímpica dedicada a perfeccionar la técnica de cada atleta.'
  },
  {
    name: 'David',
    role: 'GYMNASTICS',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800', // Reusing a gym photo since we need 4 trainers, replace if better available
    bio: 'Domina el control corporal. Experto en movimientos gimnásticos y calistenia.'
  },
  {
    name: 'Elena',
    role: 'ENDURANCE',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800', // Reusing a gym photo since we need 4 trainers, replace if better available
    bio: 'Entrenadora de resistencia, te empujará más allá de tus límites cardiovasculares.'
  }
];

export default function AboutPage() {
  const [activeCategory, setActiveCategory] = useState('Todo');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredImages = GALLERY_IMAGES.filter(img => activeCategory === 'Todo' || img.category === activeCategory);
  
  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <main className="w-full">
      {/* 1. Page Hero Banner */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className="w-full h-full object-cover object-center grayscale contrast-125 mix-blend-luminosity"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-asphalt/90 via-asphalt/50 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center">
          <ScrollReveal>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase leading-none tracking-tighter mb-4">
              NUESTRA <span className="text-volt">HISTORIA</span>
            </h1>
            <p className="font-body text-concrete text-lg md:text-xl max-w-2xl mx-auto">
              Más que un gimnasio. Somos una comunidad forjada en disciplina y pasión.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Misión y Filosofía */}
      <section className="bg-surface py-24 border-y border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center mb-24">
            <ScrollReveal direction="right">
              <span className="text-xs uppercase tracking-[0.2em] mb-4 block text-concrete font-bold">
                NUESTRO ORIGEN
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-black text-white uppercase leading-none tracking-tighter mb-6">
                FORJANDO <span className="text-volt">CARÁCTER</span> DESDE 2016
              </h2>
              <div className="font-body text-concrete space-y-4 text-base md:text-lg">
                <p>
                  Titanium Forge no nació como un gimnasio comercial más. Nació en un pequeño garaje con una visión clara: crear un espacio donde la verdadera transformación ocurra, no solo física, sino mental.
                </p>
                <p>
                  Nuestra filosofía de entrenamiento se basa en movimientos funcionales, intensidad y técnica impecable. Creemos que la disciplina forjada bajo la barra se transfiere a cada aspecto de tu vida.
                </p>
                <p>
                  Lo que nos diferencia no es el equipo que tenemos, sino la comunidad que construimos. Aquí no hay espejos ni egos, solo trabajo duro, sudor y el apoyo constante de tus compañeros de forja.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="left" delay={0.2} className="relative h-[400px] md:h-[500px]">
              <div className="absolute inset-0 border-2 border-white/10 translate-x-4 translate-y-4" />
              <img 
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=1200" 
                alt="Filosofía Titanium Forge" 
                className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-luminosity hover:grayscale-0 hover:mix-blend-normal transition-all duration-700 hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />
            </ScrollReveal>
          </div>

          {/* Timeline */}
          <div className="relative pt-12">
            <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 -translate-y-1/2 hidden md:block" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {TIMELINE.map((item, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1} direction="up" className="relative bg-[#1A1A1A] md:bg-transparent p-6 md:p-0 border border-white/5 md:border-none">
                  <div className="hidden md:flex absolute -top-12 left-0 w-4 h-4 rounded-full bg-volt shadow-[0_0_15px_#FF2E00]" />
                  <h3 className="font-heading text-3xl font-black text-white uppercase mb-2">
                    {item.year}
                  </h3>
                  <h4 className="font-heading text-volt uppercase tracking-wider mb-2">
                    {item.title}
                  </h4>
                  <p className="font-body text-concrete text-sm">
                    {item.description}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Galería de Instalaciones */}
      <section className="bg-asphalt py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            subtitle="Conoce Nuestro Espacio"
            title="LAS"
            highlight="INSTALACIONES"
            align="center"
          />
          
          <div className="mt-12 flex justify-center">
            <FilterPills 
              categories={GALLERY_CATEGORIES}
              activeCategory={activeCategory}
              onChange={setActiveCategory}
            />
          </div>

          <motion.div 
            layout
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {filteredImages.map((img, idx) => {
              // Masonry effect: first 2 images span 2 cols on desktop
              const isLarge = idx === 0 || idx === 1;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={img.url}
                  className={`group relative overflow-hidden bg-[#1A1A1A] cursor-pointer aspect-square ${isLarge ? 'md:col-span-2 md:aspect-[2/1]' : ''}`}
                  onClick={() => handleOpenLightbox(idx)}
                >
                  <img 
                    src={img.url} 
                    alt={img.title}
                    className="w-full h-full object-cover grayscale contrast-125 mix-blend-luminosity group-hover:grayscale-0 group-hover:mix-blend-normal group-hover:scale-110 transition-all duration-700"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                    <span className="bg-volt text-white text-[10px] px-3 py-1 font-black uppercase tracking-widest inline-block mb-2">
                      {img.category}
                    </span>
                    <h3 className="font-heading text-white uppercase text-xl font-bold">
                      {img.title}
                    </h3>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <Lightbox 
          images={filteredImages.map(img => ({ src: img.url, alt: img.category }))}
          currentIndex={lightboxIndex}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          onNavigate={setLightboxIndex}
        />
      </section>

      {/* 4. El Equipo */}
      <section className="bg-surface py-24 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            subtitle="Líderes de la Forja"
            title="EL"
            highlight="STAFF"
            align="center"
          />

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STAFF.map((trainer, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1} direction="up">
                <div className="group relative bg-[#1A1A1A] border border-white/5 overflow-hidden">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img 
                      src={trainer.image} 
                      alt={trainer.name} 
                      className="w-full h-full object-cover grayscale contrast-125 mix-blend-luminosity group-hover:grayscale-0 group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-700"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>
                  
                  {/* Sliding Bio Overlay */}
                  <div className="absolute inset-0 bg-asphalt/90 flex flex-col justify-center p-6 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <h4 className="font-heading text-2xl font-black text-white uppercase mb-2">
                      {trainer.name}
                    </h4>
                    <span className="text-volt font-heading uppercase text-sm tracking-widest block mb-4">
                      {trainer.role}
                    </span>
                    <p className="font-body text-concrete text-sm leading-relaxed">
                      {trainer.bio}
                    </p>
                  </div>

                  {/* Normal Info Below */}
                  <div className="p-6 relative z-10 bg-[#1A1A1A] group-hover:translate-y-full transition-transform duration-500 ease-out">
                    <h4 className="font-heading text-2xl font-black text-white uppercase mb-1">
                      {trainer.name}
                    </h4>
                    <span className="text-volt font-heading uppercase text-sm tracking-widest">
                      {trainer.role}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
