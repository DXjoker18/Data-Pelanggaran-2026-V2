
import React, { useState } from 'react';
import { UserRole } from '../types';
import { UNIT_LOGO } from '../constants';

interface LoginProps {
  onLogin: (role: UserRole, password?: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [password, setPassword] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div className="min-h-screen bg-command-primary flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Cinematic FX */}
      <div className="absolute top-[-20%] left-[-10%] w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-command-accent/10 rounded-full blur-[150px] animate-float"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-command-info/10 rounded-full blur-[150px] animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>

      <div className="w-full max-w-[420px] relative z-10 space-y-6 animate-pop">
        <div className="bg-white p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] text-center relative overflow-hidden group">
          {/* Subtle Accent Bar */}
          <div className="absolute top-0 left-0 w-full h-2 bg-command-accent group-hover:h-3 transition-all duration-500"></div>
          
          <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto bg-gray-50 rounded-[1.5rem] sm:rounded-[2rem] p-4 shadow-inner border border-gray-100 mb-6 sm:mb-8 transform hover:scale-110 transition-transform duration-700">
            <img src={UNIT_LOGO} alt="Logo" className="w-full h-full object-contain" />
          </div>
          
          <div className="space-y-2 mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-command-primary tracking-tighter uppercase leading-none">SIMAK 4/DR</h2>
            <p className="text-[8px] sm:text-[9px] text-gray-400 font-bold uppercase tracking-[0.4em] opacity-60">Integrated Strategic Portal</p>
          </div>

          {!isAdmin ? (
            <div className="space-y-4">
              <button 
                onClick={() => onLogin('viewer')}
                className="w-full bg-zinc-950 text-white py-4 sm:py-5 rounded-2xl font-black text-[10px] sm:text-[11px] uppercase tracking-[0.2em] shadow-xl hover:bg-black transition-all active:scale-95"
              >
                Peninjau Publik
              </button>
              <div className="flex items-center gap-4 py-2">
                <div className="flex-1 h-[1px] bg-gray-100"></div>
                <span className="text-[8px] font-black text-gray-300 uppercase tracking-widest">S-PERS ACCESS</span>
                <div className="flex-1 h-[1px] bg-gray-100"></div>
              </div>
              <button 
                onClick={() => setIsAdmin(true)}
                className="w-full border-2 border-command-accent/20 text-command-accent py-4 sm:py-5 rounded-2xl font-black text-[10px] sm:text-[11px] uppercase tracking-[0.2em] hover:bg-command-accent hover:text-white transition-all active:scale-95"
              >
                Administrator
              </button>
            </div>
          ) : (
            <div className="space-y-6 animate-slide-up">
              <div className="relative group">
                <i className="fas fa-shield-halved absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-command-accent transition-colors"></i>
                <input 
                  type="password" 
                  placeholder="KODE OTORITAS"
                  className="w-full bg-gray-50 pl-14 pr-4 py-4 sm:py-5 rounded-2xl text-center text-xs sm:text-sm font-black border-2 border-transparent outline-none focus:border-command-accent focus:bg-white transition-all uppercase tracking-[0.5em] placeholder:tracking-normal"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoFocus
                />
              </div>
              <div className="flex gap-3">
                <button onClick={() => setIsAdmin(false)} className="flex-1 py-4 bg-gray-50 text-gray-400 rounded-2xl font-black text-[9px] uppercase hover:bg-gray-100">Batal</button>
                <button onClick={() => onLogin('admin', password)} className="flex-[2] py-4 bg-command-accent text-white rounded-2xl font-black text-[9px] uppercase tracking-widest shadow-xl shadow-command-accent/30 active:scale-95 transition-all">Verifikasi</button>
              </div>
            </div>
          )}
        </div>
        
        <div className="text-center space-y-2 opacity-40">
          <p className="text-[8px] font-black text-white uppercase tracking-[0.4em]">Brigade Infanteri 4 / Dewa Ratna</p>
          <div className="flex items-center justify-center gap-2">
             <span className="w-1 h-1 rounded-full bg-command-accent"></span>
             <p className="text-[7px] font-medium text-white/50 uppercase tracking-[0.6em]">Secure Protocol v3.1.2</p>
             <span className="w-1 h-1 rounded-full bg-command-accent"></span>
          </div>
        </div>
      </div>
    </div>
  );
}
