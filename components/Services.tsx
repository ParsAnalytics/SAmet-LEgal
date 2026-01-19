import React from 'react';
import { FileText, Plane, Home, Briefcase, Gavel, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Services: React.FC = () => {
  const { t } = useLanguage();

  const services = [
    {
      title: t.services.items.deportation.title,
      desc: t.services.items.deportation.desc,
      icon: <AlertCircle className="w-7 h-7 text-official-red" />,
      urgent: true
    },
    {
      title: t.services.items.residency.title,
      desc: t.services.items.residency.desc,
      icon: <Home className="w-7 h-7 text-official-blue" />,
      urgent: false
    },
    {
      title: t.services.items.citizenship.title,
      desc: t.services.items.citizenship.desc,
      icon: <FileText className="w-7 h-7 text-official-blue" />,
      urgent: false
    },
    {
      title: t.services.items.visa.title,
      desc: t.services.items.visa.desc,
      icon: <Plane className="w-7 h-7 text-official-blue" />,
      urgent: false
    },
    {
      title: t.services.items.work.title,
      desc: t.services.items.work.desc,
      icon: <Briefcase className="w-7 h-7 text-official-blue" />,
      urgent: false
    },
    {
      title: t.services.items.litigation.title,
      desc: t.services.items.litigation.desc,
      icon: <Gavel className="w-7 h-7 text-official-blue" />,
      urgent: false
    }
  ];

  return (
    <div id="services" className="py-24 bg-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block w-12 h-1 bg-gold-500 mb-6"></div>
          <span className="block text-navy-600 font-bold tracking-widest uppercase text-xs mb-3">{t.services.heading}</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-900">{t.services.subheading}</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div key={idx} className={`p-8 bg-white rounded-sm border hover:border-official-blue transition-all duration-300 group ${
              service.urgent 
                ? 'border-red-200 ring-1 ring-red-50' 
                : 'border-gray-200'
            }`}>
              <div className="flex justify-between items-start mb-6">
                <div className={`p-3 rounded-sm ${service.urgent ? 'bg-red-50' : 'bg-navy-50'}`}>
                  {service.icon}
                </div>
                {service.urgent && (
                   <span className="inline-block text-[10px] font-bold text-white bg-official-red px-2 py-1 rounded-sm uppercase tracking-wider">{t.services.priority}</span>
                )}
              </div>
              
              <h3 className="text-xl font-serif font-bold text-navy-900 mb-3 group-hover:text-official-blue transition-colors">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};