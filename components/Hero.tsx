import React from 'react';
import { ShieldCheck, Scale, Users, FileText, AlertTriangle } from 'lucide-react';
import { Button } from './Button';
import { useLanguage } from '../contexts/LanguageContext';

interface HeroProps {
  onStartConsultation: () => void;
  onEmergency: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartConsultation, onEmergency }) => {
  const { t } = useLanguage();

  return (
    <div className="relative bg-official-blue overflow-hidden">
      {/* Official Geometric Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      
      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 to-official-blue/80 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center px-4 py-1.5 rounded-sm bg-white/10 border border-white/20 text-white text-xs uppercase tracking-widest font-bold mb-8 backdrop-blur-sm">
              <ShieldCheck className="w-4 h-4 mr-3 text-gold-500" />
              {t.hero.badge}
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight leading-tight mb-6 drop-shadow-lg">
              {t.hero.title} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-yellow-200">{t.hero.titleHighlight}</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl font-light leading-relaxed border-l-2 border-gold-500 pl-6">
              {t.hero.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
              <Button onClick={onStartConsultation} size="lg" variant="secondary" className="shadow-xl whitespace-nowrap">
                {t.hero.ctaAi}
              </Button>
              <Button onClick={onEmergency} size="lg" variant="outline" className="border-gray-400 text-white hover:bg-white hover:text-official-blue backdrop-blur-sm whitespace-nowrap">
                {t.hero.ctaEmergency}
              </Button>
            </div>
            
            <div className="mt-12 pt-8 border-t border-white/10 flex items-center space-x-8 text-gray-400 text-sm font-medium">
              <div className="flex items-center">
                <div className="p-1.5 bg-white/5 rounded-sm mr-2"><Scale className="w-4 h-4 text-gold-500" /></div>
                {t.hero.statLaw}
              </div>
              <div className="flex items-center">
                <div className="p-1.5 bg-white/5 rounded-sm mr-2"><Users className="w-4 h-4 text-gold-500" /></div>
                {t.hero.statCases}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative hidden lg:block">
             {/* Formal Card Stack */}
             <div className="relative rounded-sm bg-white border-t-4 border-official-blue shadow-2xl ml-4 flex flex-col">
                <div className="p-8 pb-10 relative">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                       <FileText className="w-32 h-32 text-navy-900" />
                    </div>
                    <div className="space-y-8 relative z-10">
                       <div className="flex items-start space-x-5">
                          <div className="w-12 h-12 rounded-sm bg-navy-50 border border-navy-100 flex items-center justify-center flex-shrink-0">
                            <Scale className="text-official-blue w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="text-navy-900 font-serif font-bold text-lg">{t.hero.cardTitle}</h3>
                            <p className="text-gray-600 text-sm mt-2 leading-relaxed">{t.hero.cardDesc}</p>
                          </div>
                       </div>
                       <div className="h-px bg-gray-100 w-full"></div>
                       <div className="flex items-start space-x-5">
                          <div className="w-12 h-12 rounded-sm bg-navy-50 border border-navy-100 flex items-center justify-center flex-shrink-0">
                            <ShieldCheck className="text-official-blue w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="text-navy-900 font-serif font-bold text-lg">{t.hero.cardTitle2}</h3>
                            <p className="text-gray-600 text-sm mt-2 leading-relaxed">{t.hero.cardDesc2}</p>
                          </div>
                       </div>
                    </div>
                </div>
                
                {/* Formal Urgent Notification - Integrated Footer */}
                <div className="bg-official-red text-white p-6 relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="font-serif font-bold text-base border-b border-red-700 pb-2 mb-2">{t.hero.floatingBadge}</p>
                        <p className="text-red-100 text-xs leading-relaxed">{t.hero.floatingDesc}</p>
                    </div>
                    <div className="absolute -right-2 -bottom-4 opacity-20 text-red-950">
                        <AlertTriangle className="w-16 h-16" />
                    </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};