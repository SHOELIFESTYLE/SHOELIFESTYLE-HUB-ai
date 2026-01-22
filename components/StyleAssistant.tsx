import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { getStyleAdvice } from '../services/geminiService';
import { MOCK_PRODUCTS } from '../services/mockData';
import { ChatMessage } from '../types';

const StyleAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'init', role: 'model', text: 'Welcome to SHOELIFESTYLE. I am your personal style concierge. How may I assist you with your collection today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const advice = await getStyleAdvice(input, MOCK_PRODUCTS);
    
    const modelMsg: ChatMessage = { 
      id: (Date.now() + 1).toString(), 
      role: 'model', 
      text: advice 
    };
    
    setMessages(prev => [...prev, modelMsg]);
    setIsLoading(false);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-40 bg-sl-charcoal text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-transform duration-300 ${isOpen ? 'hidden' : 'flex'} items-center gap-2 border border-sl-gold/50`}
      >
        <Sparkles size={20} className="text-sl-gold" />
        <span className="text-sm font-serif pr-1">Concierge</span>
      </button>

      {isOpen && (
        <div className="fixed bottom-8 right-8 z-50 w-[90vw] md:w-96 h-[500px] bg-white shadow-2xl rounded-lg flex flex-col overflow-hidden border border-stone-200 animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-sl-charcoal text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-sl-gold" />
              <span className="font-serif">Style Concierge</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:text-sl-gold transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-stone-50 space-y-4 relative">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[80%] p-3 rounded-lg text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-sl-charcoal text-white rounded-br-none' 
                      : 'bg-white border border-stone-200 text-sl-charcoal rounded-bl-none shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            
            {/* High Contrast, Brighter Loading State */}
            {isLoading && (
              <div className="flex justify-center w-full my-6">
                 <div className="bg-sl-gold text-white px-6 py-4 rounded-full shadow-xl flex items-center gap-4 animate-in fade-in zoom-in duration-300">
                    <Loader2 size={28} className="animate-spin text-white" />
                    <span className="font-serif tracking-widest text-sm font-bold uppercase">Analyzing your data...</span>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-stone-200 bg-white flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask for style advice..."
              className="flex-1 bg-stone-50 border border-stone-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-sl-gold"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="p-2 bg-sl-charcoal text-white rounded hover:bg-sl-gold transition-colors disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default StyleAssistant;