import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, X, AlertTriangle, ChevronDown, Minimize2, ShieldCheck } from 'lucide-react';
import { ChatMessage, RiskLevel } from '../types';
import { sendMessageToGemini } from '../services/geminiService';
import { Button } from './Button';
import { useLanguage } from '../contexts/LanguageContext';

interface ChatbotProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onEmergencyTrigger: () => void;
}

export const Chatbot: React.FC<ChatbotProps> = ({ isOpen, setIsOpen, onEmergencyTrigger }) => {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [hasInitialized, setHasInitialized] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasInitialized || isOpen) {
       setMessages(prev => {
         if (prev.length === 0) {
            return [{
              id: '1',
              sender: 'ai',
              text: t.chatbot.initial,
              timestamp: new Date()
            }];
         }
         return prev;
       });
       setHasInitialized(true);
    }
  }, [isOpen, t]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const result = await sendMessageToGemini(userMsg.text, language);
      
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: result.reply,
        timestamp: new Date(),
        isUrgent: result.riskLevel === RiskLevel.HIGH
      };

      setMessages(prev => [...prev, aiMsg]);

      if (result.riskLevel === RiskLevel.HIGH) {
         setTimeout(() => {
             onEmergencyTrigger();
         }, 1500);
      }

    } catch (error) {
      console.error(error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-official-blue text-white p-4 rounded-full shadow-2xl hover:bg-navy-900 transition-all transform hover:scale-105 flex items-center gap-2 border-2 border-white"
      >
        <Bot className="w-6 h-6" />
        <span className="font-bold text-sm hidden md:inline">Legal Support AI</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-0 right-0 md:bottom-6 md:right-6 z-50 w-full md:w-[400px] bg-white md:rounded-lg shadow-2xl border border-gray-300 flex flex-col h-[600px] max-h-[90vh] font-sans">
      {/* Header */}
      <div className="bg-official-blue p-4 rounded-t-lg flex justify-between items-center shadow-md">
        <div className="flex items-center text-white">
          <div className="w-8 h-8 bg-white/10 rounded-sm flex items-center justify-center mr-3 border border-white/20">
             <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-wide">{t.chatbot.header}</h3>
            <p className="text-[10px] text-gray-300 uppercase tracking-widest flex items-center mt-0.5">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1.5 animate-pulse"></span> {t.chatbot.online}
            </p>
          </div>
        </div>
        <div className="flex space-x-2">
            <button onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white p-1 hover:bg-white/10 rounded">
                <Minimize2 className="w-5 h-5" />
            </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-100">
        <div className="text-center text-xs text-gray-400 my-2">
           <span className="bg-gray-200 px-2 py-1 rounded-sm">Secure Triage Session</span>
        </div>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-md px-4 py-3 text-sm shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-official-blue text-white'
                  : msg.isUrgent 
                    ? 'bg-red-50 border-l-4 border-red-600 text-red-900' 
                    : 'bg-white border border-gray-200 text-gray-800'
              }`}
            >
              {msg.sender === 'ai' && !msg.isUrgent && (
                 <div className="text-[10px] font-bold text-navy-400 uppercase mb-1">AI Assistant</div>
              )}
              {msg.isUrgent && (
                <div className="flex items-center font-bold mb-2 text-red-700 uppercase text-xs tracking-wider border-b border-red-200 pb-1">
                    <AlertTriangle className="w-3 h-3 mr-1" /> {t.chatbot.urgentDetected}
                </div>
              )}
              <div className="leading-relaxed">{msg.text}</div>
              <div className={`text-[10px] mt-1 text-right ${msg.sender === 'user' ? 'text-blue-200' : 'text-gray-400'}`}>
                {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 rounded-md px-4 py-3 shadow-sm">
              <div className="flex space-x-1">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-gray-200 rounded-b-lg">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={t.chatbot.placeholder}
            className="flex-1 border border-gray-300 rounded-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-official-blue focus:border-official-blue text-sm bg-gray-50"
          />
          <button
            onClick={handleSend}
            disabled={!inputText.trim() || isTyping}
            className="bg-official-blue text-white p-3 rounded-sm hover:bg-navy-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="mt-2 text-[10px] text-gray-400 text-center flex items-center justify-center">
           <ShieldCheck className="w-3 h-3 mr-1" />
           {t.chatbot.disclaimer}
        </div>
      </div>
    </div>
  );
};