import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, ShoppingCart } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';
import FilterPills from '../components/FilterPills';

const PRODUCTS = [
  { id: 1, name: 'Whey Protein Gold', price: '$45.99', category: 'Proteínas', badge: 'Más vendido', image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2c4d8?auto=format&fit=crop&q=80&w=600' },
  { id: 2, name: 'Creatina Monohidrato', price: '$29.99', category: 'Aminoácidos', badge: null, image: 'https://images.unsplash.com/photo-1579722820903-4b98fc8dce5c?auto=format&fit=crop&q=80&w=600' },
  { id: 3, name: 'BCAA Tropical', price: '$34.99', category: 'Aminoácidos', badge: 'Nuevo', image: 'https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&q=80&w=600' },
  { id: 4, name: 'Proteína Vegana', price: '$49.99', category: 'Proteínas', badge: null, image: 'https://images.unsplash.com/photo-1622484212850-eb596d769edc?auto=format&fit=crop&q=80&w=600' },
  { id: 5, name: 'Bebida Electrolitos', price: '$3.99', category: 'Bebidas', badge: null, image: 'https://images.unsplash.com/photo-1553531384-cc64259cef88?auto=format&fit=crop&q=80&w=600' },
  { id: 6, name: 'Pre-Workout Ignite', price: '$39.99', category: 'Bebidas', badge: 'Stock limitado', image: 'https://images.unsplash.com/photo-1546483875-ad9014c88eba?auto=format&fit=crop&q=80&w=600' },
  { id: 7, name: 'Camiseta Titanium', price: '$25.99', category: 'Ropa', badge: 'Nuevo', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600' },
  { id: 8, name: 'Shorts Training', price: '$19.99', category: 'Ropa', badge: null, image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&q=80&w=600' },
];

const CATEGORIES = ['Todo', 'Proteínas', 'Aminoácidos', 'Bebidas', 'Ropa'];

const getBadgeStyle = (badge: string | null) => {
  if (badge === 'Más vendido') return 'bg-volt text-white';
  if (badge === 'Nuevo') return 'bg-white text-asphalt';
  if (badge === 'Stock limitado') return 'bg-yellow-500 text-asphalt';
  return '';
};

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('Todo');

  const filteredProducts = PRODUCTS.filter(
    (product) => activeCategory === 'Todo' || product.category === activeCategory
  );

  return (
    <main className="w-full">
      {/* 1. Page Hero Banner */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1593095948071-474c5cc2c4d8?auto=format&fit=crop&q=80&w=2000"
            alt="Tienda de Suplementos"
            className="w-full h-full object-cover"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-asphalt/80 via-asphalt/60 to-asphalt"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center mt-16">
          <ScrollReveal>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase leading-none tracking-tighter mb-6">
              NUESTRA <span className="text-volt">TIENDA</span>
            </h1>
            <p className="font-body text-concrete text-lg md:text-xl max-w-2xl mx-auto">
              Suplementos, equipamiento y ropa deportiva para potenciar tu rendimiento.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Product Grid */}
      <section className="bg-surface py-24 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="Catálogo"
            title="PRODUCTOS"
            highlight="DESTACADOS"
            align="center"
          />

          <div className="mt-12 flex justify-center">
            <FilterPills
              categories={CATEGORIES}
              activeCategory={activeCategory}
              onChange={setActiveCategory}
            />
          </div>

          <motion.div layout className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#1A1A1A] border border-white/5 group overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-square overflow-hidden bg-black/20">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Badge */}
                    {product.badge && (
                      <div className={`absolute top-4 right-4 text-[10px] px-3 py-1 font-black uppercase tracking-widest z-10 ${getBadgeStyle(product.badge)}`}>
                        {product.badge}
                      </div>
                    )}

                    {/* Hover Overlay with Button */}
                    <div className="absolute inset-0 bg-asphalt/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                      <button className="bg-volt text-white font-black uppercase px-6 py-3 text-xs flex items-center gap-2 hover:scale-105 transition-transform shadow-[4px_4px_0px_#FFFFFF]">
                        <ShoppingCart className="w-4 h-4" />
                        Ver Producto
                      </button>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <p className="text-xs uppercase tracking-widest text-concrete mb-2">
                      {product.category}
                    </p>
                    <h3 className="font-heading text-xl text-white font-bold uppercase leading-tight mb-4 flex-grow">
                      {product.name}
                    </h3>
                    <p className="font-heading text-2xl font-black text-volt">
                      {product.price}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3. CTA Banner */}
      <section className="bg-asphalt py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-5xl font-black text-white uppercase leading-tight mb-10">
              ¿No encuentras lo que buscas? <br />
              <span className="text-volt">Escríbenos y te lo conseguimos.</span>
            </h2>
            
            <a
              href="https://wa.me/593991952889?text=Hola,%20estoy%20buscando%20un%20producto%20en%20su%20tienda..."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-volt text-white font-black uppercase px-8 py-4 text-sm hover:scale-105 transition-transform shadow-[4px_4px_0px_#FFFFFF] animate-cta-pulse"
            >
              <MessageCircle className="w-5 h-5" />
              Consultar por WhatsApp
            </a>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
