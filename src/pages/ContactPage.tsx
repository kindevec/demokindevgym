import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Clock, Phone, Check } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';

// Social SVGs
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const FloatingInput = ({ 
  label, 
  type = "text", 
  value, 
  onChange, 
  isTextArea = false, 
  error = false,
  success = false
}: { 
  label: string, 
  type?: string, 
  value: string, 
  onChange: (val: string) => void, 
  isTextArea?: boolean,
  error?: boolean,
  success?: boolean
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const isActive = isFocused || value.length > 0;

  const inputClasses = `bg-transparent border ${
    error ? 'border-red-500 focus:border-red-500' : success ? 'border-green-500 focus:border-green-500' : 'border-white/10 focus:border-volt'
  } px-4 py-4 text-white font-medium outline-none transition-colors w-full`;

  return (
    <div className="relative pt-2">
      <label
        className={`absolute left-4 transition-all duration-200 pointer-events-none ${
          isActive 
            ? 'top-0 -translate-y-1 scale-[0.85] origin-left font-bold text-volt px-1 bg-surface' 
            : `top-6 text-concrete`
        }`}
      >
        {label}
      </label>
      {isTextArea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          rows={4}
          className={inputClasses}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={inputClasses}
        />
      )}
    </div>
  );
};

const useIsOpen = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkOpen = () => {
      const now = new Date();
      // GMT-5 timezone (Ecuador)
      const ecTime = new Date(now.toLocaleString("en-US", { timeZone: "America/Guayaquil" }));
      const day = ecTime.getDay(); // 0 = Sunday, 1 = Monday...
      const hour = ecTime.getHours();
      const min = ecTime.getMinutes();
      const timeStr = hour + min / 60;

      if (day >= 1 && day <= 5) { // Mon-Fri 5am to 10pm (22:00)
        setIsOpen(timeStr >= 5 && timeStr < 22);
      } else if (day === 6) { // Sat 7am to 2pm (14:00)
        setIsOpen(timeStr >= 7 && timeStr < 14);
      } else { // Sun
        setIsOpen(false);
      }
    };
    
    checkOpen();
    const interval = setInterval(checkOpen, 60000);
    return () => clearInterval(interval);
  }, []);

  return isOpen;
};

export default function ContactPage() {
  const isOpen = useIsOpen();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);

  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message || !isValidEmail(formData.email)) {
      setEmailTouched(true);
      return;
    }
    
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
      setEmailTouched(false);
    }, 3000);
  };

  return (
    <main>
      {/* 1. Page Hero Banner */}
      <section className="relative h-[60vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=2000"
            alt="Gym Contact"
            className="w-full h-full object-cover"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-asphalt via-asphalt/50 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black font-heading text-white uppercase leading-none tracking-tighter mb-4">
              PONTE EN <span className="text-volt">CONTACTO</span>
            </h1>
            <p className="text-concrete font-body text-lg max-w-2xl mx-auto">
              ¿Tienes dudas? Estamos aquí para ayudarte a dar el primer paso.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Contact Content (Split Layout) */}
      <section className="bg-surface py-24 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            
            {/* Left Column: Contact Form */}
            <ScrollReveal direction="left">
              <h2 className="text-3xl font-black font-heading text-white uppercase mb-8">
                Envíanos un Mensaje
              </h2>
              
              <div className="min-h-[400px]">
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex flex-col items-center justify-center h-full bg-[#1A1A1A] border border-white/5 p-12 text-center"
                    >
                      <motion.div
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="w-24 h-24 rounded-full bg-volt/10 flex items-center justify-center mb-6 text-volt"
                      >
                        <Check className="w-12 h-12" />
                      </motion.div>
                      <h3 className="text-2xl font-black font-heading text-white uppercase mb-2">Mensaje enviado</h3>
                      <p className="text-concrete">Nos pondremos en contacto contigo muy pronto.</p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="flex flex-col gap-6"
                    >
                      <FloatingInput
                        label="Nombre"
                        value={formData.name}
                        onChange={(val) => setFormData({ ...formData, name: val })}
                      />
                      
                      <div onBlur={() => setEmailTouched(true)}>
                        <FloatingInput
                          label="Correo Electrónico"
                          type="email"
                          value={formData.email}
                          onChange={(val) => setFormData({ ...formData, email: val })}
                          error={emailTouched && !isValidEmail(formData.email) && formData.email.length > 0}
                          success={emailTouched && isValidEmail(formData.email)}
                        />
                      </div>

                      <FloatingInput
                        label="Mensaje"
                        isTextArea
                        value={formData.message}
                        onChange={(val) => setFormData({ ...formData, message: val })}
                      />

                      <button
                        type="submit"
                        className="bg-volt text-white font-black uppercase px-8 py-4 text-sm hover:scale-105 transition-transform shadow-[4px_4px_0px_#FFFFFF] self-start mt-4"
                      >
                        Enviar Mensaje
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>

            {/* Right Column: Info Cards */}
            <ScrollReveal direction="right">
              <div className="flex flex-col gap-4 mt-8 lg:mt-0">
                <div className="bg-[#1A1A1A] border border-white/5 p-6 flex items-start gap-6 group hover:border-volt/30 transition-colors">
                  <div className="p-3 bg-white/5 rounded-none group-hover:bg-volt/10 transition-colors">
                    <MapPin className="w-8 h-8 text-volt" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black font-heading text-white uppercase mb-2">Ubicación</h3>
                    <p className="text-concrete font-body">Sector Industrial Sur, Bodega 4, Ciudad</p>
                  </div>
                </div>

                <div className="bg-[#1A1A1A] border border-white/5 p-6 flex items-start gap-6 group hover:border-volt/30 transition-colors">
                  <div className="p-3 bg-white/5 rounded-none group-hover:bg-volt/10 transition-colors">
                    <Clock className="w-8 h-8 text-volt" />
                  </div>
                  <div className="w-full">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-xl font-black font-heading text-white uppercase">Horarios</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-widest text-concrete">
                          {isOpen ? 'Abierto ahora' : 'Cerrado'}
                        </span>
                        <div className={`w-3 h-3 rounded-full ${isOpen ? 'bg-green-500 animate-live-dot' : 'bg-red-500'}`} />
                      </div>
                    </div>
                    <ul className="text-concrete font-body space-y-1">
                      <li>Lun-Vie: 5:00 AM - 10:00 PM</li>
                      <li>Sáb: 7:00 AM - 2:00 PM</li>
                      <li>Dom: Cerrado</li>
                    </ul>
                  </div>
                </div>

                <a 
                  href="https://wa.me/593991952889?text=Hola,%20quisiera%20más%20información"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#1A1A1A] border border-white/5 p-6 flex items-start gap-6 group hover:border-[#25D366]/50 transition-colors cursor-pointer"
                >
                  <div className="p-3 bg-white/5 rounded-none group-hover:bg-[#25D366]/20 transition-colors relative">
                    <Phone className="w-8 h-8 text-volt group-hover:text-[#25D366] transition-colors" />
                    <div className="absolute inset-0 border-2 border-volt group-hover:border-[#25D366] animate-wa-pulse opacity-0"></div>
                  </div>
                  <div>
                    <h3 className="text-xl font-black font-heading text-white uppercase mb-2">WhatsApp</h3>
                    <p className="text-concrete font-body text-xl">099 195 2889</p>
                  </div>
                </a>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* 3. Google Maps */}
      <section className="bg-asphalt py-16">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="w-full h-[400px] border border-white/5 relative overflow-hidden bg-surface group">
              <div className="absolute inset-0 bg-asphalt/50 pointer-events-none group-hover:bg-transparent transition-colors duration-500 z-10" />
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.227447230492!2d-78.4831683!3d-0.1806532!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a4002427c9f%3A0x44b991e158ef5572!2sQuito%2C%20Ecuador!5e0!3m2!1sen!2sus!4v1714421111111!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) grayscale(80%) contrast(120%)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Social Media Links */}
      <section className="bg-surface py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="Conéctate"
            title="NUESTRAS"
            highlight="REDES"
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <ScrollReveal delay={100} className="h-full">
              <a
                href="#"
                className="block h-64 md:h-80 bg-[#1A1A1A] border border-white/5 p-8 flex flex-col items-center justify-center gap-6 group hover:border-[#1877F2] transition-colors duration-300"
              >
                <div className="text-white/50 group-hover:text-[#1877F2] group-hover:scale-110 transition-all duration-300">
                  <FacebookIcon />
                </div>
                <span className="font-heading font-black text-xl tracking-wider text-white/50 group-hover:text-white transition-colors">
                  FACEBOOK
                </span>
              </a>
            </ScrollReveal>

            <ScrollReveal delay={200} className="h-full">
              <a
                href="#"
                className="block h-64 md:h-80 bg-[#1A1A1A] border border-white/5 p-8 flex flex-col items-center justify-center gap-6 group hover:border-[#E4405F] transition-colors duration-300"
              >
                <div className="text-white/50 group-hover:text-[#E4405F] group-hover:scale-110 transition-all duration-300">
                  <InstagramIcon />
                </div>
                <span className="font-heading font-black text-xl tracking-wider text-white/50 group-hover:text-white transition-colors">
                  INSTAGRAM
                </span>
              </a>
            </ScrollReveal>

            <ScrollReveal delay={300} className="h-full">
              <a
                href="https://wa.me/593991952889"
                target="_blank"
                rel="noopener noreferrer"
                className="block h-64 md:h-80 bg-[#1A1A1A] border border-white/5 p-8 flex flex-col items-center justify-center gap-6 group hover:border-[#25D366] transition-colors duration-300"
              >
                <div className="text-white/50 group-hover:text-[#25D366] group-hover:scale-110 transition-all duration-300 relative">
                  <WhatsAppIcon />
                  <div className="absolute inset-0 border-2 border-[#25D366] rounded-full animate-wa-pulse opacity-0"></div>
                </div>
                <span className="font-heading font-black text-xl tracking-wider text-white/50 group-hover:text-white transition-colors">
                  WHATSAPP
                </span>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
