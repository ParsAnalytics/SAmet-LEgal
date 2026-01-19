import React from 'react';
import { Briefcase, Check, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const LawyerNetwork: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Network Features Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif font-bold text-navy-900">{t.network.title}</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            {t.network.description}
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white p-8 border-t-4 border-official-blue shadow-lg hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 bg-navy-50 rounded-sm flex items-center justify-center mb-6">
              <Briefcase className="w-6 h-6 text-official-blue" />
            </div>
            <h3 className="text-lg font-serif font-bold text-navy-900 mb-4">{t.network.cards.matching.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {t.network.cards.matching.desc}
            </p>
          </div>

          <div className="bg-white p-8 border-t-4 border-gold-500 shadow-lg hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 bg-yellow-50 rounded-sm flex items-center justify-center mb-6">
              <Check className="w-6 h-6 text-gold-600" />
            </div>
            <h3 className="text-lg font-serif font-bold text-navy-900 mb-4">{t.network.cards.vetted.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {t.network.cards.vetted.desc}
            </p>
          </div>

          <div className="bg-white p-8 border-t-4 border-gray-400 shadow-lg hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 bg-gray-50 rounded-sm flex items-center justify-center mb-6">
              <Globe className="w-6 h-6 text-gray-700" />
            </div>
            <h3 className="text-lg font-serif font-bold text-navy-900 mb-4">{t.network.cards.multi.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {t.network.cards.multi.desc}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};