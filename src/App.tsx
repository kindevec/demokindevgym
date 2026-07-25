/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileNav from './components/MobileNav';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import AdminApp from './AdminApp';
import Router from './Router';

export default function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);

  if (isAdminMode) {
    return <AdminApp onLogoutMain={() => setIsAdminMode(false)} />;
  }

  return (
    <div className="bg-asphalt min-h-screen text-white font-body selection:bg-volt selection:text-white pb-20 md:pb-0">
      <Header onLoginClick={() => setIsAdminMode(true)} />
      
      <main>
        <Router />
      </main>

      <Footer />
      <MobileNav />
      <FloatingWhatsApp />
    </div>
  );
}
