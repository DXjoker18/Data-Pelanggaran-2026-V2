
import React, { useMemo } from 'react';
import { ViolationRecord, UserRole, AppSettings } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { TINDAKAN_DESCRIPTIONS } from '../constants';

interface DashboardProps {
  data: ViolationRecord[];
  role: UserRole;
  units: string[];
  settings: AppSettings;
}

const Dashboard = ({ data, units, settings }: DashboardProps) => {
  const stats = useMemo(() => {
    const total = data.length;
    const proses = data.filter(d => d.status === 'Proses Hukum').length;
    const selesai = data.filter(d => d.status === 'Selesai').length;
    
    const unitStats = units.map(s => {
      const unitData = data.filter(d => d.satuan === s);
      const unitSelesai = unitData.filter(d => d.status === 'Selesai').length;
      const unitProses = unitData.filter(d => d.status === 'Proses Hukum').length;
      
      const tindakanCounts: Record<string, number> = {};
      unitData.forEach(d => {
        if (d.status === 'Proses Hukum' && d.ketTindakan) {
          tindakanCounts[d.ketTindakan] = (tindakanCounts[d.ketTindakan] || 0) + 1;
        }
      });

      return {
        name: s,
        shortName: s.replace('Yonif ', '').replace('Brigif 4/DR', 'BRIGIF'),
        total: unitData.length,
        selesai: unitSelesai,
        proses: unitProses,
        tindakan: tindakanCounts,
        percentage: unitData.length > 0 ? Math.round((unitSelesai / unitData.length) * 100) : 0
      };
    });

    const statusData = [
      { name: 'Tuntas', value: selesai, color: '#10b981' },
      { name: 'Proses', value: proses, color: '#f59e0b' }
    ];

    const sortedUnitStats = [...unitStats].sort((a, b) => b.proses - a.proses);

    return { total, proses, selesai, unitStats, statusData, sortedUnitStats };
  }, [data, units]);

  return (
    <div className="space-y-6 sm:space-y-10 animate-slide-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-gray-100 pb-6 gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-command-primary uppercase tracking-tighter">Peta Status & Tindakan</h2>
          <p className="text-[10px] sm:text-xs text-gray-400 font-medium mt-1">Distribusi hukum per satuan jajaran Brigif 4/DR.</p>
        </div>
        <div className="flex gap-4 sm:gap-6">
           <div className="flex items-center gap-2">
             <div className="w-2.5 h-2.5 rounded-full bg-command-accent shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
             <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Tuntas</span>
           </div>
           <div className="flex items-center gap-2">
             <div className="w-2.5 h-2.5 rounded-full bg-command-warning shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
             <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Proses</span>
           </div>
        </div>
      </div>

      {/* Statistics Grid */}
      {settings.dashboard.showUnitCards && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {stats.unitStats.map((unit, i) => (
            <div key={i} className="bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-gray-200/40 transition-all duration-500 group relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-gray-50 group-hover:bg-command-accent transition-colors"></div>
              <div className="p-5 sm:p-6">
                <div className="flex justify-between items-start mb-5">
                  <div>
                    <h4 className="text-xs sm:text-sm font-black text-command-primary uppercase tracking-tight group-hover:text-command-accent transition-colors">
                      {unit.shortName}
                    </h4>
                    <p className="text-[8px] font-bold text-gray-300 uppercase tracking-widest mt-0.5 truncate max-w-[120px] sm:max-w-none">{unit.name}</p>
                  </div>
                  <div className="bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100 shadow-sm">
                    <span className="text-[9px] font-black text-command-primary">{unit.total} <span className="text-gray-400 font-bold">DATA</span></span>
                  </div>
                </div>

                <div className="space-y-2.5 mb-5">
                  <div className="flex justify-between text-[8px] font-black uppercase tracking-tight">
                    <span className="text-command-accent">Selesai: {unit.selesai}</span>
                    <span className="text-command-warning">Proses: {unit.proses}</span>
                  </div>
                  <div className="h-2 w-full bg-gray-50 rounded-full flex overflow-hidden border border-gray-100 shadow-inner">
                    <div className="h-full bg-command-accent transition-all duration-1000 shadow-[0_0_10px_rgba(16,185,129,0.3)]" style={{ width: `${(unit.selesai / (unit.total || 1)) * 100}%` }}></div>
                    <div className="h-full bg-command-warning transition-all duration-1000" style={{ width: `${(unit.proses / (unit.total || 1)) * 100}%` }}></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[8px] font-black text-gray-300 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                    <i className="fas fa-list-ul text-[7px]"></i> Rincian Aktif
                  </p>
                  {Object.keys(unit.tindakan).length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {Object.entries(unit.tindakan).map(([action, count], idx) => (
                        <div key={idx} className="relative group/tooltip">
                          <div className="flex items-center gap-1.5 bg-gray-50/50 px-2 py-1 rounded-lg border border-gray-100 text-[8px] font-bold text-gray-600 uppercase cursor-help hover:bg-command-warning/10 hover:border-command-warning/20 transition-all">
                            <span className="w-1 h-1 rounded-full bg-command-warning"></span>
                            {action}: <span className="font-black text-command-primary">{count}</span>
                          </div>
                          
                          {/* Tooltip Content */}
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 bg-command-primary text-white text-[9px] font-bold rounded-xl shadow-2xl opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all z-50 pointer-events-none">
                            <div className="relative">
                              <p className="leading-relaxed">{TINDAKAN_DESCRIPTIONS[action] || "Detail tindakan tidak tersedia."}</p>
                              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-2 h-2 bg-command-primary rotate-45"></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[8px] font-bold text-gray-400 uppercase italic">Status Nihil</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Global Summaries */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="lg:col-span-3 grid grid-cols-1 xs:grid-cols-3 gap-3 sm:gap-4">
          <CompactStat label="Total Berkas" value={stats.total} icon="fas fa-folder-open" color="bg-command-primary" />
          <CompactStat label="Aktif" value={stats.proses} icon="fas fa-clock" color="bg-command-warning" />
          <CompactStat label="Tuntas" value={stats.selesai} icon="fas fa-check-double" color="bg-command-accent" />
        </div>

        {settings.dashboard.showCharts && (
          <div className="bg-white p-6 rounded-[2rem] border border-gray-100 flex flex-col items-center justify-center shadow-sm relative group overflow-hidden">
            <div className="absolute inset-0 bg-command-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="h-32 w-full relative z-10">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.statusData}
                    innerRadius={35}
                    outerRadius={50}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {stats.statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <p className="text-sm font-black text-command-primary">
                  {stats.total > 0 ? Math.round((stats.selesai / stats.total) * 100) : 0}%
                 </p>
              </div>
            </div>
            <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mt-2 relative z-10">Penyelesaian %</p>
          </div>
        )}
      </div>

      {/* Summary Table */}
      {settings.dashboard.showSummaryTable && (
        <div className="bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-sm">
          <div className="p-6 sm:p-8 border-b border-gray-50 flex items-center justify-between">
            <div>
              <h3 className="text-sm sm:text-base font-black text-command-primary uppercase tracking-tight">Ringkasan Pelanggaran Per Satuan</h3>
              <p className="text-[9px] sm:text-[10px] text-gray-400 font-medium mt-0.5 uppercase tracking-widest">Urutan berdasarkan jumlah proses hukum terbanyak</p>
            </div>
            <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
              <i className="fas fa-sort-amount-down"></i>
            </div>
          </div>
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50/50">
                <tr className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">
                  <th className="px-8 py-5">Satuan</th>
                  <th className="px-8 py-5 text-center">Proses Hukum</th>
                  <th className="px-8 py-5 text-center">Selesai</th>
                  <th className="px-8 py-5 text-center">Total</th>
                  <th className="px-8 py-5 text-right">Efektivitas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {stats.sortedUnitStats.map((unit, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/30 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <span className="text-[10px] font-black text-gray-300 w-4">{idx + 1}</span>
                        <span className="text-[11px] font-black text-command-primary uppercase tracking-tight">{unit.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <span className={`inline-flex items-center justify-center min-w-[32px] h-8 rounded-lg font-black text-[10px] ${unit.proses > 0 ? 'bg-command-warning/10 text-command-warning border border-command-warning/20' : 'bg-gray-50 text-gray-300'}`}>
                        {unit.proses}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <span className={`inline-flex items-center justify-center min-w-[32px] h-8 rounded-lg font-black text-[10px] ${unit.selesai > 0 ? 'bg-command-accent/10 text-command-accent border border-command-accent/20' : 'bg-gray-50 text-gray-300'}`}>
                        {unit.selesai}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <span className="text-[11px] font-black text-command-primary">{unit.total}</span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden hidden sm:block">
                          <div 
                            className="h-full bg-command-accent transition-all duration-1000" 
                            style={{ width: `${unit.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-[10px] font-black text-command-primary w-10">{unit.percentage}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

function CompactStat({ label, value, icon, color }: { label: string; value: number; icon: string; color: string }) {
  return (
    <div className="bg-white p-5 sm:p-6 rounded-[1.5rem] sm:rounded-[2rem] border border-gray-100 flex items-center gap-4 sm:gap-5 hover:bg-gray-50/50 transition-all shadow-sm group active:scale-95">
      <div className={`w-10 h-10 sm:w-12 sm:h-12 ${color} text-white rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
        <i className={`${icon} text-sm sm:text-lg`}></i>
      </div>
      <div>
        <p className="text-[8px] sm:text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-0.5">{label}</p>
        <p className="text-lg sm:text-xl font-black text-command-primary leading-none">{value}</p>
      </div>
    </div>
  );
}

export default Dashboard;
