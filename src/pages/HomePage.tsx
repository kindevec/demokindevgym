import React from 'react';
import { motion } from 'motion/react';
import { Clock, Award, Dumbbell, ChevronDown, Star } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import CountUp from '../components/CountUp';
import SectionHeading from '../components/SectionHeading';
import { Link } from '../hooks/useRoute';

const heroVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { 
      staggerChildren: 0.1,
      delayChildren: 0.2
    } 
  }
};

const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const starVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } }
};

export default function HomePage() {
  const heroTitle = "FORJA TU MEJOR VERSIÓN".split(" ");

  return (
    <main>
      {/* 1. Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image & Overlays */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero background" 
            className="w-full h-full object-cover grayscale contrast-125 mix-blend-luminosity opacity-40"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-asphalt via-asphalt/50 to-transparent" />
        </div>

        {/* Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none w-full overflow-hidden flex justify-center">
          <span className="text-[15vw] font-heading font-black text-white/[0.03] select-none whitespace-nowrap">
            TITANIUM
          </span>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={heroVariants}
            className="max-w-3xl"
          >
            <motion.span variants={wordVariants} className="inline-block bg-volt text-white text-[10px] px-3 py-1 font-black uppercase tracking-widest mb-6">
              ESTÁNDAR DE ÉLITE
            </motion.span>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase leading-none tracking-tighter mb-6 font-heading flex flex-wrap gap-x-4">
              {heroTitle.map((word, i) => (
                <motion.span key={i} variants={wordVariants} className="inline-block">
                  {word}
                </motion.span>
              ))}
            </h1>
            
            <motion.p variants={wordVariants} className="text-lg md:text-xl text-concrete mb-10 max-w-xl font-body">
              Únete al gimnasio más completo de la ciudad. Equipamiento de primera, entrenadores expertos y un ambiente que te impulsa a romper tus límites.
            </motion.p>
            
            <motion.div variants={wordVariants} className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link to="/planes" className="bg-volt text-white font-black uppercase px-8 py-4 text-sm hover:scale-105 transition-transform shadow-[4px_4px_0px_#FFFFFF] animate-cta-pulse inline-flex justify-center items-center">
                Comienza Hoy
              </Link>
            </motion.div>
            
            {/* Mini-stats */}
            <motion.div variants={wordVariants} className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/10">
              <div>
                <div className="text-3xl font-heading font-black text-white mb-1">
                  <CountUp end={500} suffix="+" />
                </div>
                <div className="text-xs uppercase tracking-widest text-concrete font-bold">Atletas</div>
              </div>
              <div>
                <div className="text-3xl font-heading font-black text-white mb-1">24/7</div>
                <div className="text-xs uppercase tracking-widest text-concrete font-bold">Acceso</div>
              </div>
              <div>
                <div className="text-3xl font-heading font-black text-white mb-1">
                  <CountUp end={8} suffix="+" />
                </div>
                <div className="text-xs uppercase tracking-widest text-concrete font-bold">Años</div>
              </div>
              <div>
                <div className="text-3xl font-heading font-black text-white mb-1">
                  <CountUp end={98} suffix="%" />
                </div>
                <div className="text-xs uppercase tracking-widest text-concrete font-bold">Satisfacción</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-scroll-breath">
          <ChevronDown className="w-8 h-8 text-white/50" />
        </div>
      </section>

      {/* 2. Resumen de Beneficios */}
      <section className="bg-surface border-y border-white/5 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ScrollReveal delay={0} direction="up" distance={20}>
              <div className="bg-[#1A1A1A] border border-white/5 p-8 h-full hover:border-volt/30 transition-colors">
                <Clock className="w-10 h-10 text-volt mb-6" />
                <h3 className="text-xl font-heading font-bold text-white uppercase mb-3">Abierto 24/7</h3>
                <p className="text-concrete font-body">Entrena en tus propios términos. Nuestro acceso ininterrumpido te permite adaptar tu rutina a tu estilo de vida sin restricciones.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100} direction="up" distance={20}>
              <div className="bg-[#1A1A1A] border border-white/5 p-8 h-full hover:border-volt/30 transition-colors">
                <Award className="w-10 h-10 text-volt mb-6" />
                <h3 className="text-xl font-heading font-bold text-white uppercase mb-3">Entrenadores Certificados</h3>
                <p className="text-concrete font-body">Un equipo de profesionales dedicados a guiarte, corregir tu técnica y potenciar tus resultados de manera segura.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200} direction="up" distance={20}>
              <div className="bg-[#1A1A1A] border border-white/5 p-8 h-full hover:border-volt/30 transition-colors">
                <Dumbbell className="w-10 h-10 text-volt mb-6" />
                <h3 className="text-xl font-heading font-bold text-white uppercase mb-3">Máquinas Modernas</h3>
                <p className="text-concrete font-body">Equipamiento de última generación biomecánicamente diseñado para maximizar el estímulo muscular.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. Servicios Destacados */}
      <section className="bg-asphalt py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            subtitle="Entrena Sin Límites" 
            title="NUESTRAS" 
            highlight="CLASES" 
            align="center"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {[
              {
                title: 'CrossFit',
                level: 'Avanzado',
                image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800'
              },
              {
                title: 'Musculación',
                level: 'Todos los niveles',
                image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800'
              },
              {
                title: 'Yoga & Flexibilidad',
                level: 'Principiante',
                image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800'
              }
            ].map((cls, idx) => (
              <ScrollReveal key={idx} delay={idx * 100} direction="up" distance={20}>
                <div className="group relative h-96 overflow-hidden bg-[#1A1A1A] border border-white/5 cursor-pointer">
                  <img 
                    src={cls.image} 
                    alt={cls.title} 
                    className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-luminosity group-hover:grayscale-0 group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/50 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                  
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <span className="bg-volt text-white text-[10px] px-3 py-1 font-black uppercase tracking-widest mb-3 inline-block">
                      {cls.level}
                    </span>
                    <h3 className="text-2xl font-heading font-black text-white uppercase">{cls.title}</h3>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link to="/servicios" className="inline-block bg-transparent border border-white/20 text-white font-black uppercase px-8 py-4 text-sm hover:bg-white hover:text-asphalt transition-colors">
              Ver todas las clases
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Testimonios */}
      <section className="bg-surface border-y border-white/5 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            subtitle="Lo Que Dicen" 
            title="NUESTROS" 
            highlight="ATLETAS" 
            align="center"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {[
              {
                name: 'Carlos Mendoza',
                role: 'Miembro desde 2022',
                quote: 'Desde que me uní a Titanium Forge, he visto un cambio radical no solo en mi físico, sino en mi mentalidad. Los entrenadores realmente se preocupan por tu progreso.'
              },
              {
                name: 'Ana Silva',
                role: 'Miembro desde 2023',
                quote: 'Las instalaciones son impecables y las máquinas siempre están en perfecto estado. El ambiente es súper motivador, te impulsa a dar tu 100% todos los días.'
              },
              {
                name: 'María Fernanda',
                role: 'Miembro desde 2021',
                quote: 'Lo mejor es la flexibilidad de horarios. Al estar abierto 24/7 puedo entrenar después del trabajo sin importar la hora. ¡Totalmente recomendado!'
              }
            ].map((testimonial, idx) => (
              <ScrollReveal key={idx} delay={idx * 100} direction="up" distance={20}>
                <div className="bg-[#1A1A1A] border border-white/5 p-8 h-full flex flex-col">
                  <motion.div 
                    initial="hidden" 
                    whileInView="visible" 
                    viewport={{ once: true, margin: "-50px" }} 
                    transition={{ staggerChildren: 0.1 }} 
                    className="flex gap-1 mb-6"
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <motion.div key={star} variants={starVariants}>
                        <Star className="w-5 h-5 text-volt fill-volt" />
                      </motion.div>
                    ))}
                  </motion.div>
                  <p className="text-concrete italic font-body flex-grow mb-6">"{testimonial.quote}"</p>
                  <div>
                    <h4 className="text-white font-heading font-bold uppercase">{testimonial.name}</h4>
                    <p className="text-concrete text-xs uppercase tracking-widest mt-1">{testimonial.role}</p>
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
