
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { ViolationRecord } from '../types';

interface AIAssistantProps {
  data: ViolationRecord[];
}

export default function AIAssistant({ data }: AIAssistantProps) {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Siap! Saya adalah Intelligent Legal Assistant Brigif 4/DR. Bagaimana saya dapat membantu analisis data hukum Anda hari ini?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Anda adalah asisten hukum militer Brigif 4/Dewa Ratna. 
      Anda memiliki akses ke database pelanggaran yang berisi ${data.length} catatan.
      
      Data Ringkasan:
      - Total Pelanggaran: ${data.length}
      - Selesai: ${data.filter(d => d.status === 'Selesai').length}
      - Proses Hukum: ${data.filter(d => d.status === 'Proses Hukum').length}
      
      Gunakan data ini untuk menjawab pertanyaan pengguna dengan nada profesional militer.
      Pertanyaan: ${userMsg}`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setMessages(prev => [...prev, { role: 'ai', text: response.text || "Terjadi kendala teknis." }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'ai', text: "Koneksi terputus atau API Key tidak valid." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col h-[75vh] bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden relative">
      <div className="bg-command-primary p-6 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20">
            <i className="fas fa-brain text-white text-lg"></i>
          </div>
          <div>
            <h2 className="text-white text-xs font-black uppercase tracking-[0.2em]">Dewa Ratna Intelligence</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-command-accent animate-pulse"></span>
              <p className="text-[8px] text-white/50 font-bold uppercase tracking-widest">Active Insight Engine</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth custom-scrollbar">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-6 rounded-3xl text-[13px] leading-relaxed font-medium ${
              msg.role === 'user' 
                ? 'bg-command-primary text-white rounded-tr-none shadow-xl shadow-command-primary/10' 
                : 'bg-gray-50 text-gray-800 rounded-tl-none border border-gray-100'
            }`}>
              {msg.text.split('\n').map((line, idx) => <p key={idx} className="mb-2">{line}</p>)}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-50 px-6 py-4 rounded-3xl flex gap-1.5">
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-100"></span>
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-200"></span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="p-6 bg-gray-50/50 border-t border-gray-100">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Tulis instruksi atau analisis..."
            className="w-full pl-6 pr-16 py-5 bg-white rounded-2xl shadow-sm outline-none focus:ring-4 focus:ring-command-accent/10 text-xs font-bold text-command-primary transition-all border border-gray-100"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            disabled={isTyping || !input.trim()}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-11 h-11 bg-command-primary text-white rounded-xl flex items-center justify-center active:scale-90 transition-all disabled:opacity-30 disabled:grayscale shadow-lg shadow-command-primary/20"
          >
            <i className="fas fa-arrow-up text-sm"></i>
          </button>
        </div>
        <p className="text-[8px] text-gray-400 text-center mt-4 font-black uppercase tracking-widest opacity-50">Sesuai Peraturan Disiplin Militer & KUHPM</p>
      </div>
    </div>
  );
}
