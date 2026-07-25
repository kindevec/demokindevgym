import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useRoute } from './hooks/useRoute';
import type { Route } from './hooks/useRoute';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import PricingPage from './pages/PricingPage';
import ShopPage from './pages/ShopPage';
import ContactPage from './pages/ContactPage';

const pageComponents: Record<Route, React.FC> = {
  '/': HomePage,
  '/nosotros': AboutPage,
  '/servicios': ServicesPage,
  '/planes': PricingPage,
  '/tienda': ShopPage,
  '/contacto': ContactPage,
};

export default function Router() {
  const { route } = useRoute();
  const PageComponent = pageComponents[route];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={route}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <PageComponent />
      </motion.div>
    </AnimatePresence>
  );
}
