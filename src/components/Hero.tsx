import { motion } from 'motion/react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 50, damping: 12 } },
  };

  return (
    <section id="inicio" className="relative w-full min-h-screen flex items-center overflow-hidden pt-20 pb-12">
      <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden flex items-center justify-center">
        <span className="text-[150px] md:text-[300px] lg:text-[400px] font-black italic leading-none select-none text-white whitespace-nowrap">TITANIUM</span>
      </div>
      <div className="absolute inset-0 z-0 bg-asphalt">
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=2000"
          alt="Gym Background"
          className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-asphalt via-asphalt/50 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full mt-10 md:mt-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.div variants={itemVariants} className="inline-block bg-volt text-white px-4 py-1.5 mb-6 font-black uppercase text-xs tracking-widest border border-volt">
            ESTÁNDAR DE ÉLITE
          </motion.div>
          <motion.h1
            variants={itemVariants}
            className="text-[14vw] sm:text-7xl md:text-8xl lg:text-9xl font-black leading-[0.9] tracking-tighter uppercase"
          >
            <span className="text-volt">FORJA</span> TU MEJOR<br/>
            <span className="text-white">VERSIÓN</span>
          </motion.h1>
          
          <motion.p
            variants={itemVariants}
            className="mt-6 md:mt-8 text-concrete text-lg md:text-xl font-medium max-w-lg leading-relaxed"
          >
            No es solo entrenamiento. Es ingeniería humana aplicada al límite. Bienvenido al box más agresivo de la ciudad.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-8 mt-10 md:mt-12">
            <div className="flex gap-8">
              <div className="flex flex-col border-l-2 border-volt pl-4">
                <span className="text-3xl md:text-4xl font-black text-white">500+</span>
                <span className="text-xs text-concrete uppercase tracking-widest mt-1">Atletas</span>
              </div>
              <div className="flex flex-col border-l-2 border-volt pl-4">
                <span className="text-3xl md:text-4xl font-black text-white">24/7</span>
                <span className="text-xs text-concrete uppercase tracking-widest mt-1">Acceso</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 items-center sm:ml-auto w-full sm:w-auto mt-6 sm:mt-0">
              <a href="https://wa.me/593991952889?text=Hola,%20quiero%20empezar%20a%20entrenar%20hoy%20en%20Titanium%20Forge" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-volt text-white font-black uppercase px-8 py-4 text-sm hover:scale-105 transition-transform shadow-[4px_4px_0px_#FFFFFF] text-center inline-block">
                Empieza Hoy
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
