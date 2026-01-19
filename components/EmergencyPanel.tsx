import React, { useState } from 'react';
import { AlertTriangle, Phone, CheckCircle, X } from 'lucide-react';
import { Button } from './Button';
import { FOUNDER_LAWYER } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

interface EmergencyPanelProps {
  onClose?: () => void;
}

export const EmergencyPanel: React.FC<EmergencyPanelProps> = ({ onClose }) => {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    phone: '',
    details: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this sends to CRM/WhatsApp
    setStep(2);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border-t-4 border-red-600 animate-fade-in-up relative">
      <div className="bg-red-50 p-6 border-b border-red-100 relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-red-300 hover:text-red-800 transition-colors p-2 rounded-full hover:bg-red-100 focus:outline-none"
          aria-label="Close"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center space-x-3 text-red-800 mb-2">
          <AlertTriangle className="w-8 h-8" />
          <h2 className="text-2xl font-bold">{t.emergency.title}</h2>
        </div>
        <p className="text-red-700 ml-11">
          {t.emergency.warning}
          <br />
          <strong>{t.emergency.directLine} {FOUNDER_LAWYER}.</strong>
        </p>
      </div>

      <div className="p-8">
        {step === 1 ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.emergency.labels.name}</label>
                <input 
                  required
                  type="text" 
                  className="w-full border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 border p-2"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.emergency.labels.phone}</label>
                <input 
                  required
                  type="tel" 
                  className="w-full border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 border p-2"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.emergency.labels.location}</label>
              <input 
                required
                type="text" 
                placeholder={t.emergency.placeholders.location}
                className="w-full border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 border p-2"
                value={formData.location}
                onChange={e => setFormData({...formData, location: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.emergency.labels.details}</label>
              <textarea 
                rows={3}
                className="w-full border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500 border p-2"
                placeholder={t.emergency.placeholders.details}
                value={formData.details}
                onChange={e => setFormData({...formData, details: e.target.value})}
              ></textarea>
            </div>

            <div className="flex items-center justify-between pt-4">
              <div className="text-xs text-gray-500">
                {t.emergency.encryption}
              </div>
              <Button type="submit" variant="danger" size="lg">
                {t.emergency.submit}
              </Button>
            </div>
          </form>
        ) : (
          <div className="text-center py-10">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{t.emergency.receivedTitle}</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              {t.emergency.receivedDesc}
            </p>
            <div className="bg-gray-50 p-4 rounded-lg inline-block text-left">
              <p className="font-bold text-gray-900 flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                {t.emergency.backup}
              </p>
              <p className="text-lg text-navy-800">+90 555 000 00 00</p>
            </div>
            <div className="mt-8">
               <button onClick={onClose} className="text-gray-500 hover:text-gray-700 underline">
                 {t.emergency.return}
               </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};