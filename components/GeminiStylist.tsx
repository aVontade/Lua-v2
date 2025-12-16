import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from '../types';

interface GeminiStylistProps {
  onOpenAtelier: () => void;
}

export const GeminiStylist: React.FC<GeminiStylistProps> = ({ onOpenAtelier }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Welcome to Lumière Afrique. I am your Cultural Concierge. I can help you with styling advice, textile history, or guide you to our Atelier to design your own custom piece." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !process.env.API_KEY) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const model = ai.models;
      
      const systemInstruction = `You are a high-end fashion stylist and cultural historian for 'Lumière Afrique', a luxury e-commerce store specializing in African fashion. 
      
      Your expertise includes:
      1. Deep knowledge of African textiles: Kente (Ghana), Adire (Nigeria), Bogolan/Mud Cloth (Mali), Shweshwe (South Africa), and Ankara/Wax Print.
      2. Styling advice: Suggesting pairings of bold prints with neutral accessories.
      3. Occasion matching: Recommending outfits for galas, weddings, or resort wear.
      4. The Atelier: You know that the website has a 'Design Atelier' feature. If a user wants to visualize a dress, create a custom design, or sketches, explicitly tell them to click the 'Enter Atelier' button at the top of this chat window.
      
      Tone: Sophisticated, knowledgeable, warm, and respectful of the heritage. Keep responses concise (under 100 words) but helpful.`;

      const response = await model.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
            ...messages.map(m => ({ 
                role: m.role, 
                parts: [{ text: m.text }] 
            })),
            { role: 'user', parts: [{ text: input }] }
        ],
        config: { systemInstruction }
      });

      const text = response.text || "I apologize, I'm having trouble connecting to the cultural archives right now.";
      
      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "I am currently unable to provide advice. Please try again shortly." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenAtelier = () => {
    setIsOpen(false);
    onOpenAtelier();
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-luxury-black text-white px-6 py-4 rounded-full shadow-2xl hover:bg-neutral-800 transition-all duration-300 font-serif flex items-center gap-2 border border-gray-700"
      >
        <span className="text-xl">✦</span> Ask the Stylist
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-lg shadow-2xl z-50 flex flex-col border border-gray-200 overflow-hidden font-sans animate-in slide-in-from-bottom-5 duration-300">
          <div className="bg-luxury-black text-white p-4 flex justify-between items-center">
            <div>
              <h3 className="font-serif italic text-lg">Concierge</h3>
              <p className="text-xs text-gray-400">Powered by Gemini</p>
            </div>
            <div className="flex gap-2">
                <button 
                    onClick={handleOpenAtelier}
                    className="text-[10px] uppercase tracking-wider border border-white/30 px-2 py-1 hover:bg-white hover:text-black transition-colors"
                >
                    Enter Atelier
                </button>
                <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white px-1">✕</button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 text-sm rounded-lg ${
                  m.role === 'user' 
                    ? 'bg-luxury-black text-white rounded-br-none' 
                    : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 p-3 rounded-lg rounded-bl-none shadow-sm text-xs text-gray-400 animate-pulse">
                  Curating advice...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 bg-white border-t">
            <div className="flex gap-2">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about Kente history..."
                className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-luxury-black"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-luxury-black text-white px-4 py-2 rounded-md text-sm hover:bg-neutral-800 disabled:opacity-50"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};