import React, { useState } from 'react';
import { Menu, X, Globe, ShieldAlert, ChevronDown, Phone, Mail } from 'lucide-react';
import { APP_NAME } from '../constants';
import { Button } from './Button';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../types';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setIsLangOpen(false);
  };

  const navLinks = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.network, href: '#network' },
    { name: t.nav.emergency, href: '#emergency', isPrimary: true },
  ];

  return (
    <div className="sticky top-0 z-50 shadow-md">
      {/* Official Top Bar */}
      <div className="bg-navy-900 text-white text-xs py-2 px-4 hidden md:block border-b border-navy-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-gray-300"><Phone className="w-3 h-3 mr-2 text-gold-500" /> +90 212 000 00 00</span>
            <span className="flex items-center text-gray-300"><Mail className="w-3 h-3 mr-2 text-gold-500" /> info@migrationsupport.tr</span>
          </div>
          <div className="text-gray-400 font-serif italic">
            Official Legal Support Platform
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center cursor-pointer group" onClick={() => onNavigate('#home')}>
              <div className="w-12 h-12 bg-official-blue rounded-sm flex items-center justify-center mr-3 shadow-sm group-hover:bg-navy-900 transition-colors">
                <span className="text-white font-serif font-bold text-2xl">M</span>
              </div>
              <div className="flex flex-col">
                <h1 className="text-lg font-bold text-navy-900 tracking-tight leading-none uppercase font-serif">{APP_NAME}</h1>
                <p className="text-[10px] text-gold-600 uppercase tracking-widest font-semibold mt-1">Legal Defense Center</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.href);
                  }}
                  className={`px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors duration-200 ${
                    link.isPrimary 
                      ? '' 
                      : 'text-navy-800 hover:text-official-blue hover:bg-gray-50 rounded-sm'
                  }`}
                >
                  {link.isPrimary ? (
                    <Button variant="danger" size="sm">
                      <ShieldAlert className="w-4 h-4 mr-2" />
                      {link.name}
                    </Button>
                  ) : (
                    link.name
                  )}
                </a>
              ))}
              
              <div className="h-6 w-px bg-gray-300 mx-2"></div>

              {/* Language Selector */}
              <div className="relative">
                <button 
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center text-navy-800 hover:text-official-blue cursor-pointer focus:outline-none px-3 py-2 rounded-sm hover:bg-gray-50"
                >
                  <Globe className="w-4 h-4 mr-2 text-gray-500" />
                  <span className="text-sm font-bold">{language}</span>
                  <ChevronDown className="w-3 h-3 ml-1 text-gray-400" />
                </button>
                
                {isLangOpen && (
                  <div className="absolute right-0 mt-2 w-32 bg-white rounded-sm shadow-xl border border-gray-200 ring-1 ring-black ring-opacity-5 z-50">
                    {(['EN', 'TR', 'RU'] as Language[]).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => handleLanguageChange(lang)}
                        className="block w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-navy-50 hover:text-official-blue border-b border-gray-50 last:border-0"
                      >
                        {lang === 'EN' ? 'English' : lang === 'TR' ? 'Türkçe' : 'Русский'}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden space-x-4">
              <button 
                  onClick={() => {
                    const langs: Language[] = ['EN', 'TR', 'RU'];
                    const currentIndex = langs.indexOf(language);
                    const nextIndex = (currentIndex + 1) % langs.length;
                    setLanguage(langs[nextIndex]);
                  }}
                  className="text-navy-900 font-bold text-sm border border-gray-300 rounded-sm px-2 py-1 bg-gray-50"
                >
                  {language}
                </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-sm text-navy-800 hover:bg-gray-100 focus:outline-none"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpen(false);
                    onNavigate(link.href);
                  }}
                  className={`block px-3 py-3 rounded-sm text-base font-bold uppercase tracking-wide border-l-4 ${
                    link.isPrimary 
                      ? 'text-official-red bg-red-50 border-official-red' 
                      : 'text-navy-800 hover:bg-white border-transparent hover:border-official-blue'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};