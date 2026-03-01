
import React, { useState } from 'react';
import { ViolationRecord, UserRole, AppSettings } from '../types';

interface DatabaseProps {
  data: ViolationRecord[];
  role: UserRole;
  settings: AppSettings;
  onEdit: (record: ViolationRecord) => void;
  onDelete: (id: string) => void;
}

export default function Database({ data, role, settings, onEdit, onDelete }: DatabaseProps) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<ViolationRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ViolationRecord | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const filtered = data.filter(d => 
    d.nama.toLowerCase().includes(search.toLowerCase()) ||
    d.nrp.includes(search) ||
    d.perkara.toLowerCase().includes(search.toLowerCase()) ||
    d.satuan.toLowerCase().includes(search.toLowerCase())
  );

  const executeDelete = () => {
    if (deleteTarget) {
      onDelete(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  const handleDownloadPDF = async (record: ViolationRecord) => {
    const element = document.getElementById('pdf-content-area');
    if (!element) return;

    setIsGenerating(true);
    const opt = {
      margin: [0.5, 0.5],
      filename: `KARTU_HUKUM_${record.nrp}_${record.nama.replace(/\s+/g, '_').toUpperCase()}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 3, useCORS: true, letterRendering: true },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    try {
      // @ts-expect-error html2pdf is global
      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const getPerkaraStyle = (perkara: string) => {
    switch (perkara) {
      case 'Narkoba': return 'bg-red-50 text-red-600 border-red-100';
      case 'Desersi': return 'bg-orange-50 text-orange-600 border-orange-100';
      case 'Asusila': return 'bg-purple-50 text-purple-600 border-purple-100';
      default: return 'bg-blue-50 text-blue-600 border-blue-100';
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-white p-4 sm:p-6 rounded-[1.5rem] sm:rounded-[2.5rem] border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 shadow-sm">
        <div>
          <h2 className="text-base sm:text-lg font-black text-gray-900 uppercase tracking-tight">Database Hukum</h2>
          <p className="text-[9px] sm:text-[10px] text-gray-400 font-medium">Monitoring arsip digital personel Brigif 4/DR.</p>
        </div>
        <div className="relative group w-full md:w-80">
          <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-command-accent transition-colors"></i>
          <input 
            type="text" 
            placeholder="Cari Nama / NRP / Perkara..."
            className="w-full pl-11 pr-4 py-3 sm:py-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-[10px] sm:text-[11px] font-bold outline-none focus:ring-4 focus:ring-command-accent/10 focus:bg-white transition-all shadow-inner"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className={`bg-white rounded-[1.5rem] sm:rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-sm ${settings.general.compactMode ? 'sm:rounded-[1.5rem]' : ''}`}>
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[700px] sm:min-w-full">
            <thead className="bg-gray-50/50 border-b border-gray-100">
              <tr className={`text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] ${settings.general.compactMode ? 'text-[8px]' : ''}`}>
                <th className={`${settings.general.compactMode ? 'px-3 py-3' : 'px-4 sm:px-6 py-4'}`}>Data Personel</th>
                <th className={`${settings.general.compactMode ? 'px-3 py-3' : 'px-4 sm:px-6 py-4'}`}>Unit</th>
                <th className={`${settings.general.compactMode ? 'px-3 py-3' : 'px-4 sm:px-6 py-4'}`}>Perkara</th>
                <th className={`${settings.general.compactMode ? 'px-3 py-3' : 'px-4 sm:px-6 py-4'}`}>Status</th>
                <th className={`${settings.general.compactMode ? 'px-3 py-3' : 'px-4 sm:px-6 py-4'} text-center`}>Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(item => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-all group">
                  <td className={`${settings.general.compactMode ? 'px-3 py-2.5' : 'px-4 sm:px-6 py-4'}`}>
                    <div className="flex items-center gap-3">
                      <div className={`${settings.general.compactMode ? 'w-7 h-7' : 'w-8 h-8'} rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-command-accent group-hover:text-white transition-colors`}>
                        <i className={`fas fa-user ${settings.general.compactMode ? 'text-[8px]' : 'text-[10px]'}`}></i>
                      </div>
                      <div className="max-w-[150px] sm:max-w-none">
                        <p className={`${settings.general.compactMode ? 'text-[9px]' : 'text-[10px] sm:text-[11px]'} font-black text-gray-900 uppercase truncate`}>{item.nama}</p>
                        <p className={`${settings.general.compactMode ? 'text-[7px]' : 'text-[8px] sm:text-[9px]'} font-bold text-gray-400 uppercase`}>
                          {item.pangkat} {settings.database.showNrp && `• ${item.nrp}`}
                        </p>
                        {settings.database.showJabatan && (
                          <p className={`${settings.general.compactMode ? 'text-[6px]' : 'text-[7px]'} font-bold text-gray-300 uppercase mt-0.5`}>{item.jabatan}</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className={`${settings.general.compactMode ? 'px-3 py-2.5' : 'px-4 sm:px-6 py-4'}`}>
                    <span className={`px-2 py-0.5 bg-zinc-100 rounded ${settings.general.compactMode ? 'text-[7px]' : 'text-[8px] sm:text-[9px]'} font-black text-zinc-500 uppercase tracking-widest`}>{item.satuan}</span>
                  </td>
                  <td className={`${settings.general.compactMode ? 'px-3 py-2.5' : 'px-4 sm:px-6 py-4'}`}>
                    <span className={`px-2 py-0.5 rounded-lg border ${settings.general.compactMode ? 'text-[7px]' : 'text-[8px] sm:text-[9px]'} font-black uppercase tracking-wider ${getPerkaraStyle(item.perkara)}`}>
                      {item.perkara}
                    </span>
                  </td>
                  <td className={`${settings.general.compactMode ? 'px-3 py-2.5' : 'px-4 sm:px-6 py-4'}`}>
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${item.status === 'Selesai' ? 'bg-command-accent shadow-[0_0_8px_#10b981]' : 'bg-command-warning shadow-[0_0_8px_#f59e0b]'}`}></div>
                      <span className={`${settings.general.compactMode ? 'text-[8px]' : 'text-[9px] sm:text-[10px]'} font-black uppercase tracking-tight ${item.status === 'Selesai' ? 'text-command-accent' : 'text-command-warning'}`}>{item.status}</span>
                    </div>
                  </td>
                  <td className={`${settings.general.compactMode ? 'px-3 py-2.5' : 'px-4 sm:px-6 py-4'} text-center`}>
                    <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                      <button onClick={() => setSelected(item)} className={`${settings.general.compactMode ? 'w-7 h-7' : 'w-8 h-8 sm:w-10 sm:h-10'} bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center hover:bg-command-primary hover:text-white transition-all active:scale-90`}>
                        <i className={`fas fa-file-alt ${settings.general.compactMode ? 'text-[8px]' : 'text-[10px]'}`}></i>
                      </button>
                      
                      {role === 'admin' && (
                        <>
                          <button onClick={() => onEdit(item)} className={`${settings.general.compactMode ? 'w-7 h-7' : 'w-8 h-8 sm:w-10 sm:h-10'} bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all active:scale-90`}>
                            <i className={`fas fa-edit ${settings.general.compactMode ? 'text-[8px]' : 'text-[10px]'}`}></i>
                          </button>
                          
                          {(settings.database.allowDeleteAll || item.status === 'Selesai') && (
                            <button onClick={() => setDeleteTarget(item)} className={`${settings.general.compactMode ? 'w-7 h-7' : 'w-8 h-8 sm:w-10 sm:h-10'} bg-red-50 text-red-500 rounded-xl flex items-center justify-center hover:bg-red-600 hover:text-white transition-all active:scale-90`}>
                              <i className={`fas fa-trash ${settings.general.compactMode ? 'text-[8px]' : 'text-[10px]'}`}></i>
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="p-20 text-center">
            <i className="fas fa-inbox text-4xl text-gray-200 mb-4"></i>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Tidak ada data ditemukan</p>
          </div>
        )}
      </div>

      {deleteTarget && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-red-950/95 backdrop-blur-xl animate-fadeIn" onClick={() => setDeleteTarget(null)}></div>
          <div className="relative z-10 w-full max-w-sm bg-black border border-red-500/50 rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(239,68,68,0.3)] animate-pop">
            <div className="bg-red-600 p-8 text-white text-center">
              <i className="fas fa-exclamation-triangle text-4xl mb-4"></i>
              <h3 className="text-xl font-black uppercase tracking-tighter">Konfirmasi Hapus</h3>
              <p className="text-[9px] font-bold text-red-100 uppercase tracking-widest mt-1">Data: {deleteTarget.nama}</p>
            </div>
            <div className="p-8 space-y-6">
              <p className="text-[10px] text-gray-400 font-bold text-center uppercase leading-relaxed">Penghapusan data bersifat permanen dan tidak dapat dibatalkan.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteTarget(null)} className="flex-1 py-4 bg-zinc-900 text-white rounded-2xl font-black text-[10px] uppercase">Batal</button>
                <button onClick={executeDelete} className="flex-[2] py-4 bg-red-600 text-white rounded-2xl font-black text-[10px] uppercase shadow-lg shadow-red-600/30">Ya, Hapus Permanen</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center p-0 sm:p-4">
          <div className="absolute inset-0 bg-command-primary/95 backdrop-blur-md animate-fadeIn" onClick={() => setSelected(null)}></div>
          <div className="relative z-10 w-full max-w-2xl h-full sm:h-auto sm:max-h-[90vh] bg-white sm:rounded-[2.5rem] overflow-hidden shadow-2xl animate-pop flex flex-col mobile-full">
            
            <div id="pdf-content-area" className="flex-1 overflow-y-auto bg-white p-4 sm:p-6 custom-scrollbar">
               <div className="flex items-center justify-between mb-4 border-b-2 border-gray-100 pb-4">
                  <div className="flex items-center gap-3">
                    <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjYjSsZVtaywJ8A2lDDkvRk4_Z4wQHx87JYBSyvT1MnGXAR95LX4WNuBr-PLFHv-PaZ2OKKQ-RHizYBS4ywaO3FaWT0EZNvxTy_xybMaK0PG4epPl2Q9ha2HRQSqCpWVo9KDAm9OvAv1roi27T6UsdxetgwJY9qGntSW_fE-IyaIpZ_ur5IZT_48Aq7af26/s200/LOGO_BRIGIF_4.png" className="w-12 h-12 object-contain" alt="Logo" />
                    <div>
                      <h4 className="text-lg font-black text-command-primary tracking-tighter uppercase leading-none">BERKAS DIGITAL HUKUM</h4>
                      <p className="text-[8px] font-bold text-gray-400 uppercase mt-1 tracking-widest">Sistem Informasi Manajemen Brigif 4/DR</p>
                    </div>
                  </div>
                  <div className="text-right hidden xs:block">
                    <p className="text-[9px] font-black text-command-accent uppercase tracking-widest">RAHASIA / RESTRICTED</p>
                    <p className="text-[7px] font-bold text-gray-400 mt-0.5 uppercase">LOG_ID: {selected.id.slice(-8)}</p>
                  </div>
               </div>

               <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
                  <ModalInfoItem label="Nama Lengkap" value={selected.nama} />
                  <ModalInfoItem label="Pangkat / NRP" value={`${selected.pangkat} / ${selected.nrp}`} />
                  <ModalInfoItem label="Satuan Asal" value={selected.satuan} />
                  <ModalInfoItem label="Jenis Perkara" value={selected.perkara} />
                  <ModalInfoItem label="Status Berkas" value={selected.status} />
                  <ModalInfoItem label="Tindakan Terakhir" value={selected.ketTindakan || 'Nihil'} />
               </div>

               <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
                  <h5 className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-2">Kronologis & Keterangan</h5>
                  <p className="text-[10px] font-bold text-gray-700 leading-relaxed italic">"{selected.kronologis}"</p>
               </div>

               <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col xs:flex-row justify-between items-center opacity-40 text-[7px] font-black text-gray-400 uppercase tracking-[0.2em] gap-2">
                 <span>Tanda Tangan Elektronik Valid</span>
                 <span>Dicetak pada: {new Date().toLocaleString('id-ID')}</span>
               </div>
            </div>

            {/* Footer modal dengan padding bawah ekstra untuk mobile agar tidak tertutup dock navigasi bawah sistem (safe area) */}
            <div className="p-6 sm:p-8 pb-10 sm:pb-8 bg-gray-50/80 border-t border-gray-100 flex gap-4 shrink-0 relative z-[1200]">
               <button onClick={() => setSelected(null)} className="flex-1 py-4 bg-white border border-gray-200 text-gray-400 rounded-2xl font-black text-[10px] uppercase transition-all hover:bg-gray-100">Kembali</button>
               <button 
                 onClick={() => handleDownloadPDF(selected)}
                 disabled={isGenerating}
                 className={`flex-[2] py-4 bg-command-primary text-white rounded-2xl font-black text-[10px] uppercase shadow-2xl shadow-command-primary/30 flex items-center justify-center gap-3 active:scale-95 transition-all ${isGenerating ? 'opacity-50' : ''}`}
               >
                 {isGenerating ? <i className="fas fa-spinner animate-spin"></i> : <i className="fas fa-file-pdf"></i>}
                 Download Kartu Hukum
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ModalInfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[7px] sm:text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-[9px] sm:text-[10px] font-black text-command-primary uppercase tracking-tight truncate">{value}</p>
    </div>
  );
}
