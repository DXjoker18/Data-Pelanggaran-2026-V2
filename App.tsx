
import React, { useState, useEffect, useCallback } from 'react';
import { UserRole, ViolationRecord, ViewType } from './types';
import { ADMIN_PASS, UNIT_LOGO, SATUAN_LIST, THEME_CONFIGS } from './constants';
import { syncDataToSupabase, fetchDataFromSupabase, deleteFromSupabase } from './services/supabase';
import Dashboard from './components/Dashboard';
import Database from './components/Database';
import DataForm from './components/DataForm';
import Login from './components/Login';
import AIAssistant from './components/AIAssistant';
import Settings from './components/Settings';
import { AppSettings } from './types';

const DEFAULT_SETTINGS: AppSettings = {
  dashboard: {
    showSummaryTable: true,
    showCharts: true,
    showUnitCards: true,
  },
  database: {
    allowDeleteAll: false,
    showNrp: true,
    showJabatan: true,
  },
  general: {
    compactMode: false,
    animationsEnabled: true,
    theme: 'jungle',
  },
};

export default function App() {
  const [role, setRole] = useState<UserRole | null>(null);
  const [activeView, setActiveView] = useState<ViewType>(ViewType.DASHBOARD);
  const [data, setData] = useState<ViolationRecord[]>([]);
  const [units, setUnits] = useState<string[]>(SATUAN_LIST);
  const [editingRecord, setEditingRecord] = useState<ViolationRecord | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [isMenuVisible, setIsMenuVisible] = useState(true);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    const savedData = localStorage.getItem('brigif_data_v3');
    if (savedData) setData(JSON.parse(savedData));
    
    // Sync with Supabase on load
    const loadSupabaseData = async () => {
      const result = await fetchDataFromSupabase('violation_records');
      if (result.success && result.data) {
        setData(result.data as ViolationRecord[]);
        localStorage.setItem('brigif_data_v3', JSON.stringify(result.data));
      }
    };
    loadSupabaseData();

    const savedUnits = localStorage.getItem('brigif_units_v3');
    if (savedUnits) setUnits(JSON.parse(savedUnits));
    const savedRole = sessionStorage.getItem('user_role');
    if (savedRole) setRole(savedRole as UserRole);
    const savedSettings = localStorage.getItem('brigif_settings_v3');
    if (savedSettings) setSettings(JSON.parse(savedSettings));
  }, []);

  useEffect(() => {
    const themeConfig = THEME_CONFIGS[settings.general.theme];
    if (themeConfig) {
      document.documentElement.style.setProperty('--command-accent', themeConfig.accent);
      document.documentElement.style.setProperty('--command-primary', themeConfig.dark);
      document.documentElement.style.setProperty('--command-bg-gradient', themeConfig.gradient);
    }
  }, [settings.general.theme]);

  const handleUpdateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    localStorage.setItem('brigif_settings_v3', JSON.stringify(newSettings));
    showToast("Pengaturan Diperbarui");
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = (selectedRole: UserRole, password?: string) => {
    if (selectedRole === 'admin') {
      if (password === ADMIN_PASS) {
        setRole('admin');
        sessionStorage.setItem('user_role', 'admin');
        showToast("Akses Komando Aktif");
      } else {
        alert("Password Salah!");
      }
    } else {
      setRole('viewer');
      sessionStorage.setItem('user_role', 'viewer');
      showToast("Selamat Datang");
    }
  };

  const handleLogout = () => {
    setRole(null);
    sessionStorage.removeItem('user_role');
  };

  const handleAddUnit = (newUnit: string) => {
    const updatedUnits = [...units, newUnit];
    setUnits(updatedUnits);
    localStorage.setItem('brigif_units_v3', JSON.stringify(updatedUnits));
  };

  const handleEditUnit = (oldName: string, newName: string) => {
    const updatedUnits = units.map(u => u === oldName ? newName : u);
    setUnits(updatedUnits);
    localStorage.setItem('brigif_units_v3', JSON.stringify(updatedUnits));
    setData(prev => prev.map(r => r.satuan === oldName ? { ...r, satuan: newName } : r));
  };

  const handleDeleteUnit = (unitName: string) => {
    const filtered = units.filter(u => u !== unitName);
    setUnits(filtered);
    localStorage.setItem('brigif_units_v3', JSON.stringify(filtered));
  };

  const saveData = async (record: ViolationRecord) => {
    const updatedData = [...data];
    const index = updatedData.findIndex(d => d.id === record.id);
    if (index > -1) updatedData[index] = record;
    else updatedData.push(record);
    
    setData(updatedData);
    localStorage.setItem('brigif_data_v3', JSON.stringify(updatedData));
    
    // Sync to Supabase
    const syncResult = await syncDataToSupabase('violation_records', record);
    if (syncResult.success) {
      showToast("Data Tersinkron ke Supabase");
    } else {
      showToast("Gagal Sinkron ke Supabase");
    }

    setEditingRecord(null);
    setActiveView(ViewType.DATABASE);
    showToast("Data Berhasil Disimpan");
  };

  const deleteRecord = useCallback(async (id: string) => {
    const updatedData = data.filter(d => d.id !== id);
    setData(updatedData);
    localStorage.setItem('brigif_data_v3', JSON.stringify(updatedData));
    
    // Sync to Supabase
    const deleteResult = await deleteFromSupabase('violation_records', id);
    if (deleteResult.success) {
      showToast("Data Terhapus dari Supabase");
    }

    showToast("Data Terhapus");
  }, [data]);

  if (!role) return <Login onLogin={handleLogin} />;

  return (
    <div className="h-[100dvh] bg-command-primary flex items-center justify-center p-0 sm:p-4 md:p-8 relative overflow-hidden transition-colors duration-1000">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05)_0%,transparent_50%)]"></div>
      
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        <div className="absolute w-full h-[2px] bg-command-accent animate-scan"></div>
      </div>

      <div className="w-full max-w-[1400px] h-full sm:h-[90vh] flex flex-col relative z-10 transition-all duration-700">
        <main className="flex-1 bg-white sm:rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden animate-pop border border-white/20 relative mobile-full">
          
          <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 sm:px-10 py-4 sm:py-6 flex items-center justify-between shrink-0 sticky top-0 z-30">
             <div className="flex items-center gap-3 sm:gap-6">
               <div className="flex items-center gap-2 sm:gap-3">
                 <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-50 rounded-xl p-1.5 border border-gray-100 shadow-sm flex items-center justify-center">
                    <img src={UNIT_LOGO} alt="Unit" className="w-full h-full object-contain" />
                 </div>
                 <div className="hidden xs:block w-[1px] h-6 bg-gray-200"></div>
                 <div className="flex flex-col">
                    <h2 className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] text-command-primary leading-none">
                      SIMAK 4/DR
                    </h2>
                    <p className="text-[8px] sm:text-[9px] font-bold text-command-accent uppercase mt-1">
                      {activeView === ViewType.DASHBOARD && "Command Dashboard"}
                      {activeView === ViewType.DATABASE && "Legal Archive"}
                      {activeView === ViewType.INPUT && "Input Records"}
                      {activeView === ViewType.AI && "Intelligence Assistant"}
                      {activeView === ViewType.SETTINGS && "System Configuration"}
                    </p>
                 </div>
               </div>
             </div>
             
             <div className="flex items-center gap-2 sm:gap-4">
               <button 
                 onClick={() => setIsMenuVisible(!isMenuVisible)}
                 className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all active:scale-90 ${
                   isMenuVisible ? 'bg-gray-100 text-gray-400' : 'bg-command-accent text-white shadow-lg animate-pulse'
                 }`}
               >
                 <i className={`fas ${isMenuVisible ? 'fa-chevron-down' : 'fa-chevron-up'} text-[10px]`}></i>
               </button>
               <button 
                onClick={handleLogout} 
                className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center active:scale-90"
               >
                 <i className="fas fa-power-off text-[10px]"></i>
               </button>
             </div>
          </header>

          <div className={`flex-1 overflow-y-auto p-4 sm:p-8 md:p-12 bg-gray-50/40 custom-scrollbar scroll-smooth relative no-scroll-x ${settings.general.compactMode ? 'sm:p-4 md:p-6' : ''}`}>
            <div key={activeView} className={settings.general.animationsEnabled ? 'animate-pop' : ''}>
              {activeView === ViewType.DASHBOARD && <Dashboard data={data} role={role} units={units} settings={settings} />}
              {activeView === ViewType.DATABASE && (
                <Database 
                  data={data} 
                  role={role} 
                  settings={settings}
                  onEdit={(r) => { setEditingRecord(r); setActiveView(ViewType.INPUT); }} 
                  onDelete={deleteRecord}
                />
              )}
              {activeView === ViewType.INPUT && (
                <DataForm 
                  record={editingRecord} 
                  units={units}
                  onAddUnit={handleAddUnit}
                  onEditUnit={handleEditUnit}
                  onDeleteUnit={handleDeleteUnit}
                  onSave={saveData} 
                  onCancel={() => setActiveView(ViewType.DATABASE)} 
                />
              )}
              {activeView === ViewType.AI && <AIAssistant data={data} />}
              {activeView === ViewType.SETTINGS && <Settings settings={settings} onUpdate={handleUpdateSettings} />}
              {/* Spacer lebih besar untuk memastikan konten paling bawah tidak terhalang dock */}
              <div className="h-32 sm:h-40"></div>
            </div>
          </div>

          <div className={`fixed sm:absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 transition-all duration-700 z-40 w-[90%] sm:w-auto ${
            isMenuVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-32 opacity-0 pointer-events-none scale-90'
          }`}>
            <nav className="dock-blur border border-white/10 px-2 sm:px-4 py-2 sm:py-3 rounded-[2rem] sm:rounded-[3rem] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] flex items-center justify-around sm:justify-center gap-1 sm:gap-2">
              <DockItem 
                active={activeView === ViewType.DASHBOARD} 
                onClick={() => setActiveView(ViewType.DASHBOARD)} 
                icon="fas fa-chart-pie" 
                label="Beranda" 
              />
              <div className="w-[1px] h-8 bg-white/5 hidden sm:block"></div>
              <DockItem 
                active={activeView === ViewType.DATABASE} 
                onClick={() => setActiveView(ViewType.DATABASE)} 
                icon="fas fa-database" 
                label="Database" 
              />
              {role === 'admin' && (
                <>
                  <div className="w-[1px] h-8 bg-white/5 hidden sm:block"></div>
                  <DockItem 
                    active={activeView === ViewType.INPUT} 
                    onClick={() => { setEditingRecord(null); setActiveView(ViewType.INPUT); }} 
                    icon="fas fa-plus" 
                    label="Input" 
                    accent 
                  />
                  <div className="w-[1px] h-8 bg-white/5 hidden sm:block"></div>
                  <DockItem 
                    active={activeView === ViewType.AI} 
                    onClick={() => setActiveView(ViewType.AI)} 
                    icon="fas fa-robot" 
                    label="AI" 
                  />
                  <div className="w-[1px] h-8 bg-white/5 hidden sm:block"></div>
                  <DockItem 
                    active={activeView === ViewType.SETTINGS} 
                    onClick={() => setActiveView(ViewType.SETTINGS)} 
                    icon="fas fa-cog" 
                    label="Set" 
                  />
                </>
              )}
            </nav>
          </div>
        </main>
      </div>

      {toast && (
        <div className="fixed top-6 sm:top-10 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-xl text-command-primary text-[10px] font-black uppercase px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-2xl z-[1000] border border-command-accent/20 flex items-center gap-4 animate-slide-up">
          <div className="w-5 h-5 sm:w-6 sm:h-6 bg-command-accent rounded-full flex items-center justify-center text-white text-[8px] sm:text-[10px] shadow-lg shadow-command-accent/30">
            <i className="fas fa-check"></i>
          </div>
          <span className="tracking-widest whitespace-nowrap">{toast}</span>
        </div>
      )}
    </div>
  );
}

function DockItem({ active, onClick, icon, label, accent }: { active: boolean; onClick: () => void; icon: string; label: string; accent?: boolean }) {
  return (
    <button 
      onClick={onClick}
      className={`relative flex flex-col sm:flex-row items-center gap-1 sm:gap-3 px-3 sm:px-6 py-2 sm:py-3 rounded-2xl sm:rounded-[2rem] transition-all duration-500 group active:scale-95 ${
        active 
          ? (accent ? 'bg-command-accent text-white shadow-xl shadow-command-accent/30' : 'bg-white/10 text-white') 
          : 'text-gray-500 hover:text-white hover:bg-white/5'
      }`}
    >
      <i className={`${icon} text-xs sm:text-[10px] ${active ? 'animate-pulse' : 'group-hover:scale-110 transition-transform'}`}></i>
      <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.15em] hidden xs:block">{label}</span>
      {active && !accent && (
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-command-accent rounded-full shadow-[0_0_8px_#10b981]"></div>
      )}
    </button>
  );
}
