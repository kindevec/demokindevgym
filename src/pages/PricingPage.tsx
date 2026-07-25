import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';

const PLANS = [
  {
    id: 'diario',
    name: 'DIARIO',
    price: '$5',
    period: '/día',
    features: ['Acceso por 1 día', 'Todas las áreas', 'Duchas y vestidores'],
    isPopular: false,
  },
  {
    id: 'mensual',
    name: 'MENSUAL',
    price: '$50',
    period: '/mes',
    features: ['Acceso ilimitado', 'WODs Programados', 'Locker estándar', 'App de rutinas'],
    isPopular: false,
  },
  {
    id: 'trimestral',
    name: 'TRIMESTRAL',
    price: '$120',
    period: '/trimestre',
    features: ['Acceso ilimitado', 'Open Box', 'App de Seguimiento', 'Locker Premium', 'Evaluación física gratuita'],
    isPopular: true,
  },
  {
    id: 'anual',
    name: 'ANUAL',
    price: '$400',
    period: '/año',
    features: ['Todo lo del Trimestral', 'Coaching Personalizado', 'Nutrición Deportiva', 'Fisioterapia Mensual', '2 meses gratis incluidos'],
    isPopular: false,
  },
];

const FAQS = [
  {
    question: '¿Puedo cambiar de plan?',
    answer: 'Sí, puedes upgraar o cambiar tu plan en cualquier momento. Solo comunícate con recepción o escríbenos a nuestro WhatsApp para gestionar el cambio.',
  },
  {
    question: '¿Hay periodo de permanencia?',
    answer: 'No, puedes cancelar cuando quieras, aunque te sugerimos terminar tu ciclo de facturación actual para aprovechar los beneficios ya pagados.',
  },
  {
    question: '¿Qué incluye la evaluación física?',
    answer: 'Nuestra evaluación física incluye medición de composición corporal (porcentaje de grasa, masa muscular, índice de masa corporal), pruebas de resistencia y fuerza, y establecimiento de objetivos.',
  },
  {
    question: '¿Puedo congelar mi membresía?',
    answer: 'Sí, puedes congelar tu membresía hasta por 30 días al año en caso de viajes prolongados, vacaciones, o por razones médicas con el debido comprobante.',
  },
  {
    question: '¿Hay descuento para parejas/familias?',
    answer: 'Sí, ofrecemos planes familiares y para parejas. Pregunta por nuestros descuentos en paquetes grupales en nuestro WhatsApp o recepción.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const featureVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } }
};

export default function PricingPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <>
      {/* 1. Page Hero Banner */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-asphalt pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className="w-full h-full object-cover grayscale contrast-125 mix-blend-luminosity opacity-40"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-asphalt via-asphalt/50 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center w-full">
          <ScrollReveal delay={0.1}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-white uppercase leading-none tracking-tighter mb-6">
              PLANES Y <span className="text-volt">MEMBRESÍAS</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-concrete font-body text-lg md:text-xl max-w-2xl mx-auto">
              Invierte en ti. Elige el plan que se adapte a tu compromiso.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Pricing Cards */}
      <section className="bg-surface py-24 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            subtitle="Membresías Titanium"
            title="ELIGE TU"
            highlight="ARMA"
            description="Planes diseñados para destruir tus límites."
            align="split"
          />

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {PLANS.map((plan) => (
              <motion.div 
                key={plan.id}
                variants={cardVariants}
                className={`relative flex flex-col bg-[#1A1A1A] border transition-transform duration-300 ${
                  plan.isPopular 
                    ? 'border-volt shadow-[0_0_30px_rgba(255,46,0,0.15)] lg:scale-105 z-10' 
                    : 'border-white/5 hover:border-white/10'
                } p-8`}
              >
                {plan.isPopular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-volt text-white text-[10px] px-3 py-1 font-black uppercase tracking-widest whitespace-nowrap">
                      MÁS POPULAR
                    </span>
                  </div>
                )}
                
                <h3 className="text-xl font-heading font-black text-white uppercase tracking-wider mb-2">
                  {plan.name}
                </h3>
                
                <div className="mb-6 flex items-baseline gap-1">
                  <span className="text-4xl font-heading font-black text-white">{plan.price}</span>
                  <span className="text-concrete font-body text-sm">{plan.period}</span>
                </div>

                <motion.ul 
                  className="flex-1 space-y-4 mb-8"
                  variants={containerVariants}
                >
                  {plan.features.map((feature, i) => (
                    <motion.li key={i} variants={featureVariants} className="flex items-start gap-3 text-sm text-concrete">
                      <Check className="w-5 h-5 text-volt shrink-0" />
                      <span className="font-body">{feature}</span>
                    </motion.li>
                  ))}
                </motion.ul>

                <a 
                  href={`https://wa.me/593991952889?text=Hola, quiero inscribirme en el plan ${plan.name} de Titanium Forge.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center font-heading font-black uppercase tracking-wider py-4 text-sm transition-all duration-300 w-full ${
                    plan.isPopular 
                      ? 'bg-volt text-white hover:scale-105 shadow-[4px_4px_0px_#FFFFFF]' 
                      : 'bg-transparent border border-white/20 text-white hover:bg-white hover:text-asphalt'
                  }`}
                >
                  Inscribirse
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. FAQ Section */}
      <section className="bg-asphalt py-24 relative">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeading 
            subtitle="Dudas Frecuentes"
            title="PREGUNTAS"
            highlight="FRECUENTES"
            align="center"
          />

          <div className="mt-16 flex flex-col">
            {FAQS.map((faq, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="border-b border-white/10">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
                  >
                    <h4 className="text-lg font-heading font-bold uppercase text-white group-hover:text-volt transition-colors pr-8">
                      {faq.question}
                    </h4>
                    <motion.div
                      animate={{ rotate: openFaqIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-concrete shrink-0"
                    >
                      <ChevronDown className="w-6 h-6" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openFaqIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-concrete font-body leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
