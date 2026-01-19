import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { LawyerNetwork } from './components/LawyerNetwork';
import { EmergencyPanel } from './components/EmergencyPanel';
import { Chatbot } from './components/Chatbot';
import { APP_NAME } from './constants';
import { LanguageProvider } from './contexts/LanguageContext';

const AppContent: React.FC = () => {
  // Simple Hash Routing State
  const [currentView, setCurrentView] = useState('#home');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);

  // Handle hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#home';
      setCurrentView(hash);
      
      // If direct link to emergency
      if (hash === '#emergency') {
        setShowEmergencyModal(true);
      } else {
        // Ensure modal is closed if we navigate away from #emergency
        setShowEmergencyModal(false);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Init

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (view: string) => {
    window.location.hash = view;
  };

  const handleEmergencyTrigger = () => {
    setShowEmergencyModal(true);
    navigate('#emergency');
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <Navbar currentView={currentView} onNavigate={navigate} />

      <main>
        {/* Render Emergency Modal Overlay if active */}
        {showEmergencyModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-navy-900/80 backdrop-blur-sm animate-fade-in">
             <EmergencyPanel onClose={() => {
               navigate('#home'); // This will trigger hashchange which closes the modal via the useEffect above
             }} />
          </div>
        )}

        <Hero 
          onStartConsultation={() => setIsChatOpen(true)}
          onEmergency={handleEmergencyTrigger}
        />
        
        <Services />
        
        <div id="network">
           <LawyerNetwork />
        </div>

        {/* Footer */}
        <footer className="bg-navy-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-xl font-bold mb-4">{APP_NAME}</h3>
              <p className="text-gray-400 max-w-sm">
                A legal technology platform connecting foreigners with verified attorneys in Turkey.
                Bridging the gap to justice through trusted legal connections.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#services" className="hover:text-white">Services</a></li>
                <li><a href="#network" className="hover:text-white">Our Lawyers</a></li>
                <li><a href="#emergency" className="hover:text-white text-red-400">Emergency Help</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="text-gray-400 text-sm">Istanbul, Turkey</p>
              <p className="text-gray-400 text-sm">info@migrationsupport.tr</p>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-navy-800 text-center text-xs text-gray-500">
             © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </div>
        </footer>
      </main>

      <Chatbot 
        isOpen={isChatOpen} 
        setIsOpen={setIsChatOpen} 
        onEmergencyTrigger={handleEmergencyTrigger}
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;