/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Pricing from './components/Pricing';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import MobileNav from './components/MobileNav';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import AdminApp from './AdminApp';

export default function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);

  if (isAdminMode) {
    return <AdminApp onLogoutMain={() => setIsAdminMode(false)} />;
  }

  return (
    <div className="bg-asphalt min-h-screen text-white font-body selection:bg-volt selection:text-white pb-20 md:pb-0">
      <Header onLoginClick={() => setIsAdminMode(true)} />
      
      <main>
        <Hero />
        
        {/* Placeholder for Clases y Entrenadores just to give scroll space before Pricing */}
        <section id="clases" className="py-24 bg-surface border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="w-full md:w-1/2">
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white uppercase leading-none tracking-tighter">NUESTRAS <br/><span className="text-volt">CLASES</span></h2>
              <p className="mt-6 text-concrete text-base md:text-lg max-w-md leading-relaxed">
                WOD, Weightlifting, Gymnastics y Endurance. No importa tu nivel, te llevaremos al límite absoluto.
              </p>
              <div className="mt-8 flex flex-col gap-4">
                {['WOD (Workout of the Day)', 'Weightlifting', 'Gymnastics'].map(cls => (
                  <div key={cls} className="flex justify-between items-center border-b border-white/10 pb-4">
                    <span className="font-bold text-lg uppercase tracking-wide">{cls}</span>
                    <span className="text-volt text-2xl font-black">+</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full md:w-1/2 aspect-square md:aspect-auto md:h-[600px] bg-[#1A1A1A] border-2 border-white/5 p-4 flex items-center justify-center relative overflow-hidden group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200" alt="CrossFit Class" className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125 opacity-80 mix-blend-luminosity group-hover:grayscale-0 group-hover:mix-blend-normal group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 opacity-20 pointer-events-none transition-opacity duration-700 group-hover:opacity-0">
                  <div className="w-full h-full border-[20px] border-white/5 rounded-full scale-150 -translate-x-1/4 -translate-y-1/4"></div>
                </div>
            </div>
          </div>
        </section>

        <section id="entrenadores" className="py-24 bg-asphalt relative">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-xs uppercase tracking-[0.2em] mb-4 text-concrete font-bold">Líderes de la Forja</h2>
            <h3 className="text-4xl md:text-6xl lg:text-7xl font-black text-white uppercase leading-none tracking-tighter">EL <span className="text-volt">STAFF</span></h3>
            <p className="mt-6 text-concrete font-medium max-w-2xl mx-auto text-base md:text-lg leading-relaxed">Entrenadores certificados que no tendrán piedad de ti. Especialistas en biomecánica, fuerza y condicionamiento extremo.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
              {[
                { name: 'Marcus', img: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&q=80&w=800', role: 'Head Coach' },
                { name: 'Sarah', img: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800', role: 'Weightlifting' },
                { name: 'David', img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800', role: 'Gymnastics' },
                { name: 'Elena', img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=800', role: 'Endurance' }
              ].map((coach, index) => (
                <div key={index} className="bg-surface border border-white/5 group overflow-hidden flex flex-col cursor-pointer">
                  <div className="h-80 bg-[#1A1A1A] w-full relative overflow-hidden">
                    <img src={coach.img} alt={`Coach ${coach.name}`} className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-luminosity opacity-80 group-hover:grayscale-0 group-hover:mix-blend-normal group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-6 text-left border-t border-white/5 relative z-10 bg-surface group-hover:border-volt/50 transition-colors">
                    <h4 className="font-black text-xl uppercase tracking-wide">{coach.name}</h4>
                    <p className="text-volt text-xs font-bold uppercase tracking-widest mt-1">{coach.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Pricing />
        <Gallery />
        
        <section id="redes" className="py-24 bg-surface border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-xs uppercase tracking-[0.2em] mb-4 text-concrete font-bold">Conecta con la Comunidad</h2>
            <h3 className="text-4xl md:text-6xl lg:text-7xl font-black text-white uppercase leading-none tracking-tighter">NUESTRAS <span className="text-volt">REDES</span></h3>
            <p className="mt-6 text-concrete font-medium max-w-2xl mx-auto text-base md:text-lg leading-relaxed">Síguenos, conéctate con la comunidad y mantente al tanto de nuestros entrenamientos.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
              <a href="https://www.facebook.com/kindevec/" target="_blank" rel="noopener noreferrer" className="bg-[#1A1A1A] border border-white/5 h-64 md:h-80 flex flex-col items-center justify-center group hover:border-[#1877F2] transition-colors relative overflow-hidden">
                <div className="absolute inset-0 z-0 transition-opacity duration-500 group-hover:opacity-10">
                  <img src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800" alt="Facebook Community" className="w-full h-full object-cover grayscale opacity-60 mix-blend-luminosity" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-asphalt/50"></div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1877F2]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-0"></div>
                
                <div className="relative z-10 flex flex-col items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-concrete group-hover:text-[#1877F2] transition-colors duration-500 mb-4 scale-90 group-hover:scale-100"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  <span className="font-black uppercase tracking-widest text-lg text-white">Facebook</span>
                </div>
              </a>
              
              <a href="https://www.instagram.com/kindevx/" target="_blank" rel="noopener noreferrer" className="bg-[#1A1A1A] border border-white/5 h-64 md:h-80 flex flex-col items-center justify-center group hover:border-[#E4405F] transition-colors relative overflow-hidden">
                <div className="absolute inset-0 z-0 transition-opacity duration-500 group-hover:opacity-10">
                  <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800" alt="Instagram Community" className="w-full h-full object-cover grayscale opacity-60 mix-blend-luminosity" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-asphalt/50"></div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#E4405F]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-0"></div>
                
                <div className="relative z-10 flex flex-col items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-concrete group-hover:text-[#E4405F] transition-colors duration-500 mb-4 scale-90 group-hover:scale-100"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  <span className="font-black uppercase tracking-widest text-lg text-white">Instagram</span>
                </div>
              </a>
              
              <a href="https://wa.me/593991952889?text=Hola,%20vengo%20desde%20su%20sitio%20web" target="_blank" rel="noopener noreferrer" className="bg-[#1A1A1A] border border-white/5 h-64 md:h-80 flex flex-col items-center justify-center group hover:border-[#25D366] transition-colors relative overflow-hidden">
                <div className="absolute inset-0 z-0 transition-opacity duration-500 group-hover:opacity-10">
                  <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800" alt="WhatsApp Community" className="w-full h-full object-cover grayscale opacity-60 mix-blend-luminosity" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-asphalt/50"></div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#25D366]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-0"></div>
                
                <div className="relative z-10 flex flex-col items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="currentColor" className="text-concrete group-hover:text-[#25D366] transition-colors duration-500 mb-4 scale-90 group-hover:scale-100"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  <span className="font-black uppercase tracking-widest text-lg text-white">WhatsApp</span>
                  <span className="text-concrete text-sm mt-2 font-bold relative z-10 group-hover:text-white transition-colors duration-500">099 195 2889</span>
                </div>
              </a>
            </div>
          </div>
        </section>

      </main>

      <Footer />
      <MobileNav />
      <FloatingWhatsApp />
    </div>
  );
}
