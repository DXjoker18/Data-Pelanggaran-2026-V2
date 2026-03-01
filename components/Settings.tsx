import React from 'react';
import { AppSettings, AppTheme } from '../types';
import { THEME_CONFIGS } from '../constants';

interface SettingsProps {
  settings: AppSettings;
  onUpdate: (newSettings: AppSettings) => void;
}

export default function Settings({ settings, onUpdate }: SettingsProps) {
  const toggleDashboard = (key: keyof AppSettings['dashboard']) => {
    onUpdate({
      ...settings,
      dashboard: { ...settings.dashboard, [key]: !settings.dashboard[key] }
    });
  };

  const toggleDatabase = (key: keyof AppSettings['database']) => {
    onUpdate({
      ...settings,
      database: { ...settings.database, [key]: !settings.database[key] }
    });
  };

  const toggleGeneral = (key: keyof AppSettings['general']) => {
    onUpdate({
      ...settings,
      general: { ...settings.general, [key]: !settings.general[key] }
    });
  };

  const setTheme = (theme: AppTheme) => {
    onUpdate({
      ...settings,
      general: { ...settings.general, theme }
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-slide-up pb-20">
      <div className="flex items-center gap-4 border-b border-gray-100 pb-6">
        <div className="w-12 h-12 bg-command-primary text-white rounded-2xl flex items-center justify-center shadow-lg">
          <i className="fas fa-cog text-xl"></i>
        </div>
        <div>
          <h2 className="text-2xl font-black text-command-primary uppercase tracking-tighter">Sistem Pengaturan</h2>
          <p className="text-xs text-gray-400 font-medium mt-1 uppercase tracking-widest">Konfigurasi visual dan fungsional aplikasi SIMAK 4/DR.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Theme Selection */}
        <section className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6 md:col-span-2">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-command-accent/10 text-command-accent rounded-xl flex items-center justify-center">
              <i className="fas fa-palette text-xs"></i>
            </div>
            <h3 className="text-sm font-black text-command-primary uppercase tracking-tight">Tema Aplikasi</h3>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {(Object.keys(THEME_CONFIGS) as AppTheme[]).map((themeKey) => {
              const theme = THEME_CONFIGS[themeKey];
              const isActive = settings.general.theme === themeKey;
              return (
                <button
                  key={themeKey}
                  onClick={() => setTheme(themeKey)}
                  className={`p-4 rounded-3xl border-2 transition-all flex flex-col items-center gap-3 group ${
                    isActive ? 'border-command-accent bg-command-accent/5' : 'border-gray-100 hover:border-gray-200 bg-white'
                  }`}
                >
                  <div 
                    className="w-12 h-12 rounded-2xl shadow-inner flex items-center justify-center text-white"
                    style={{ background: theme.gradient }}
                  >
                    {isActive && <i className="fas fa-check text-xs"></i>}
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${isActive ? 'text-command-accent' : 'text-gray-400'}`}>
                    {themeKey}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Dashboard Settings */}
        <section className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-command-accent/10 text-command-accent rounded-xl flex items-center justify-center">
              <i className="fas fa-chart-pie text-xs"></i>
            </div>
            <h3 className="text-sm font-black text-command-primary uppercase tracking-tight">Pengaturan View Dashboard</h3>
          </div>
          
          <div className="space-y-4">
            <SettingToggle 
              label="Tampilkan Tabel Ringkasan" 
              description="Menampilkan tabel statistik pelanggaran per satuan di bawah dashboard."
              active={settings.dashboard.showSummaryTable} 
              onToggle={() => toggleDashboard('showSummaryTable')} 
            />
            <SettingToggle 
              label="Tampilkan Grafik Lingkaran" 
              description="Menampilkan grafik persentase penyelesaian berkas."
              active={settings.dashboard.showCharts} 
              onToggle={() => toggleDashboard('showCharts')} 
            />
            <SettingToggle 
              label="Tampilkan Kartu Satuan" 
              description="Menampilkan rincian pelanggaran dalam bentuk kartu per satuan."
              active={settings.dashboard.showUnitCards} 
              onToggle={() => toggleDashboard('showUnitCards')} 
            />
          </div>
        </section>

        {/* Database Settings */}
        <section className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-command-warning/10 text-command-warning rounded-xl flex items-center justify-center">
              <i className="fas fa-database text-xs"></i>
            </div>
            <h3 className="text-sm font-black text-command-primary uppercase tracking-tight">Pengaturan View Database & Hapus</h3>
          </div>

          <div className="space-y-4">
            <SettingToggle 
              label="Izinkan Hapus Semua Status" 
              description="Jika nonaktif, hanya data dengan status 'Selesai' yang dapat dihapus."
              active={settings.database.allowDeleteAll} 
              onToggle={() => toggleDatabase('allowDeleteAll')} 
              warning
            />
            <SettingToggle 
              label="Tampilkan NRP di Tabel" 
              description="Menampilkan kolom NRP pada daftar database utama."
              active={settings.database.showNrp} 
              onToggle={() => toggleDatabase('showNrp')} 
            />
            <SettingToggle 
              label="Tampilkan Jabatan" 
              description="Menampilkan rincian jabatan pada baris data database."
              active={settings.database.showJabatan} 
              onToggle={() => toggleDatabase('showJabatan')} 
            />
          </div>
        </section>

        {/* General Settings */}
        <section className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6 md:col-span-2">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-command-info/10 text-command-info rounded-xl flex items-center justify-center">
              <i className="fas fa-sliders-h text-xs"></i>
            </div>
            <h3 className="text-sm font-black text-command-primary uppercase tracking-tight">Pengaturan Umum Sistem</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <SettingToggle 
              label="Mode Kompak" 
              description="Mengurangi padding dan ukuran elemen untuk tampilan lebih padat."
              active={settings.general.compactMode} 
              onToggle={() => toggleGeneral('compactMode')} 
            />
            <SettingToggle 
              label="Animasi Transisi" 
              description="Mengaktifkan efek animasi saat berpindah antar menu."
              active={settings.general.animationsEnabled} 
              onToggle={() => toggleGeneral('animationsEnabled')} 
            />
          </div>
        </section>
      </div>

      <div className="bg-command-primary/5 p-6 rounded-3xl border border-command-primary/10 text-center">
        <p className="text-[10px] font-black text-command-primary uppercase tracking-[0.3em]">SIMAK 4/DR System Configuration v3.2.0</p>
      </div>
    </div>
  );
}

function SettingToggle({ label, description, active, onToggle, warning }: { label: string; description: string; active: boolean; onToggle: () => void; warning?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors group">
      <div className="flex-1">
        <h4 className={`text-[11px] font-black uppercase tracking-tight ${warning && active ? 'text-command-danger' : 'text-command-primary'}`}>
          {label}
          {warning && <i className="fas fa-exclamation-triangle ml-2 text-[8px] opacity-50"></i>}
        </h4>
        <p className="text-[9px] text-gray-400 font-medium mt-1 leading-relaxed">{description}</p>
      </div>
      <button 
        onClick={onToggle}
        className={`shrink-0 w-12 h-6 rounded-full relative transition-all duration-500 ${
          active ? (warning ? 'bg-command-danger shadow-lg shadow-command-danger/20' : 'bg-command-accent shadow-lg shadow-command-accent/20') : 'bg-gray-200'
        }`}
      >
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-500 shadow-sm ${
          active ? 'left-7' : 'left-1'
        }`}></div>
      </button>
    </div>
  );
}
