
import React, { useState, useEffect } from 'react';
import { ViolationRecord } from '../types';
import { PERKARA_LIST, PANGKAT_LIST, TINDAKAN_LIST } from '../constants';

interface DataFormProps {
  record: ViolationRecord | null;
  units: string[];
  onAddUnit: (newUnit: string) => void;
  onEditUnit: (oldName: string, newName: string) => void;
  onDeleteUnit: (unitName: string) => void;
  onSave: (record: ViolationRecord) => void;
  onCancel: () => void;
}

export default function DataForm({ 
  record, 
  units, 
  onAddUnit, 
  onEditUnit, 
  onDeleteUnit, 
  onSave, 
  onCancel 
}: DataFormProps) {
  const [formData, setFormData] = useState<Partial<ViolationRecord>>({
    id: '',
    nama: '',
    pangkat: PANGKAT_LIST[0],
    nrp: '',
    satuan: units[0] || '',
    jabatan: '',
    perkara: PERKARA_LIST[0],
    tanggal: new Date().toISOString().split('T')[0],
    status: 'Proses Hukum',
    ketTindakan: TINDAKAN_LIST[0],
    kronologis: ''
  });

  const [isManagingUnits, setIsManagingUnits] = useState(false);
  const [newUnitName, setNewUnitName] = useState('');
  const [editingUnitIndex, setEditingUnitIndex] = useState<number | null>(null);
  const [editUnitValue, setEditUnitValue] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    if (record) {
      setFormData(record);
    }
  }, [record]);

  useEffect(() => {
    if (!formData.satuan && units.length > 0) {
      setFormData(prev => ({ ...prev, satuan: units[0] }));
    }
  }, [units, formData.satuan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = formData.id || Date.now().toString();
    const finalData = { ...formData };
    if (finalData.status === 'Selesai') {
      delete finalData.ketTindakan;
    }
    onSave({ ...finalData, id } as ViolationRecord);
  };

  const handleCreateUnit = () => {
    if (newUnitName.trim()) {
      onAddUnit(newUnitName.trim());
      setFormData(prev => ({ ...prev, satuan: newUnitName.trim() }));
      setNewUnitName('');
    }
  };

  const startEditUnit = (index: number, name: string) => {
    setEditingUnitIndex(index);
    setEditUnitValue(name);
  };

  const saveEditUnit = (oldName: string) => {
    if (editUnitValue.trim() && editUnitValue !== oldName) {
      onEditUnit(oldName, editUnitValue.trim());
    }
    setEditingUnitIndex(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-2xl mx-auto pb-8 space-y-6">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 space-y-6">
        <div className="text-center mb-8">
          <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter">
            {record ? 'Edit Data' : 'Input Data'}
          </h2>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-1">Lengkapi form di bawah</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1 relative">
            <label className="text-[10px] font-black text-gray-400 ml-3 uppercase">Asal Satuan</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <select 
                  name="satuan"
                  value={formData.satuan}
                  onChange={handleChange}
                  className="w-full bg-slate-50 p-4 rounded-2xl text-xs font-bold border-gray outline-gray focus:ring-2 focus:ring-command-accent/20 appearance-none pr-10"
                >
                  {units.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  <i className="fas fa-chevron-down text-[10px]"></i>
                </div>
              </div>
              <button 
                type="button"
                onClick={() => setIsManagingUnits(true)}
                className="w-12 h-12 bg-slate-800 text-white rounded-2xl flex items-center justify-center shadow-md active:scale-90 transition-all"
              >
                <i className="fas fa-cog text-xs"></i>
              </button>
            </div>
          </div>
          <FormSelect label="Jenis Perkara" name="perkara" value={formData.perkara} options={PERKARA_LIST} onChange={handleChange} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput label="Nama Lengkap" name="nama" placeholder="Nama..." value={formData.nama} onChange={handleChange} required />
          <FormSelect label="Pangkat" name="pangkat" value={formData.pangkat} options={PANGKAT_LIST} onChange={handleChange} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormInput label="NRP" name="nrp" placeholder="NRP..." value={formData.nrp} onChange={handleChange} required />
          <FormInput label="Jabatan" name="jabatan" placeholder="Jabatan..." value={formData.jabatan} onChange={handleChange} required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput label="Tanggal Kejadian" name="tanggal" type="date" value={formData.tanggal} onChange={handleChange} required />
          <FormSelect label="Status" name="status" value={formData.status} options={['Proses Hukum', 'Selesai']} onChange={handleChange} />
        </div>

        {formData.status === 'Proses Hukum' && (
          <div className="animate-fadeIn">
            <FormSelect label="Tindakan" name="ketTindakan" value={formData.ketTindakan || TINDAKAN_LIST[0]} options={TINDAKAN_LIST} onChange={handleChange} />
          </div>
        )}

        <div className="space-y-1">
          <label className="text-[10px] font-black text-gray-400 ml-3 uppercase">Kronologis</label>
          <textarea 
            name="kronologis"
            value={formData.kronologis}
            onChange={handleChange}
            rows={4}
            required
            className="w-full bg-slate-50 p-4 rounded-2xl text-xs font-bold border-none outline-none focus:ring-2 focus:ring-command-accent/20 transition-all"
          ></textarea>
        </div>

        <div className="flex gap-4 pt-4">
          <button type="button" onClick={onCancel} className="flex-1 font-black text-gray-400 text-xs uppercase">Batal</button>
          <button type="submit" className="flex-[2] army-gradient py-4 rounded-2xl text-black font-black text-xs uppercase shadow-lg active:scale-95 transition-all">Simpan Data</button>
        </div>
      </form>

      {record && record.history && record.history.length > 0 && (
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden animate-fadeIn">
          <button 
            type="button"
            onClick={() => setShowHistory(!showHistory)}
            className="w-full p-6 flex items-center justify-between text-left group"
          >
            <div>
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Riwayat Perubahan Data</h3>
              <p className="text-[11px] font-bold text-gray-800 mt-1 uppercase">{record.history.length} Versi Terdahulu Tersimpan</p>
            </div>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${showHistory ? 'bg-command-accent text-white rotate-180' : 'bg-slate-50 text-gray-400'}`}>
              <i className="fas fa-chevron-down"></i>
            </div>
          </button>
          {showHistory && (
            <div className="p-6 border-t border-slate-50 bg-slate-50/30 space-y-4">
              <div className="relative pl-4 space-y-4 before:content-[''] before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-200">
                {[...record.history].reverse().map((entry, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[21px] top-1.5 w-3 h-3 rounded-full bg-white border-2 border-slate-300"></div>
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[9px] font-black text-command-primary uppercase tracking-wider bg-command-accent/10 px-2 py-0.5 rounded-full">
                          Revisi #{record.history!.length - idx}
                        </span>
                        <span className="text-[9px] font-bold text-gray-400">
                          {new Date(entry.timestamp).toLocaleString('id-ID')}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[9px] text-gray-500 font-bold uppercase">
                        <div><i className="fas fa-id-card mr-1"></i> {entry.changes.pangkat} / {entry.changes.nrp}</div>
                        <div><i className="fas fa-info-circle mr-1"></i> {entry.changes.status}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {isManagingUnits && (
        <div className="fixed inset-0 bg-gray/80 backdrop-blur-md z-[1000] flex items-center justify-center p-6">
          <div className="bg-black w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl animate-pop flex flex-col max-h-[85vh]">
            <div className="army-gradient p-6 text-white text-center">
              <h3 className="font-black text-xs uppercase tracking-widest">Kelola Satuan</h3>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="flex gap-2 bg-slate-50 p-3 rounded-2xl">
                <input 
                  type="text"
                  value={newUnitName}
                  onChange={(e) => setNewUnitName(e.target.value)}
                  className="flex-1 bg-white p-3 rounded-xl text-xs font-bold outline-none"
                  placeholder="Satuan Baru..."
                />
                <button onClick={handleCreateUnit} className="w-12 h-12 army-gradient text-gray rounded-xl flex items-center justify-center"><i className="fas fa-plus"></i></button>
              </div>
              <div className="space-y-2">
                {units.map((unit, index) => (
                  <div key={index} className="flex items-center gap-2 bg-white p-3 rounded-xl border group">
                    {editingUnitIndex === index ? (
                      <div className="flex-1 flex gap-2">
                        <input autoFocus type="text" value={editUnitValue} onChange={(e) => setEditUnitValue(e.target.value)} className="flex-1 bg-slate-50 p-2 rounded-lg text-xs font-bold border-2 border-command-accent outline-none" />
                        <button onClick={() => saveEditUnit(unit)} className="text-command-accent px-2"><i className="fas fa-check"></i></button>
                      </div>
                    ) : (
                      <>
                        <span className="flex-1 text-xs font-bold text-gray-700">{unit}</span>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => startEditUnit(index, unit)} className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center"><i className="fas fa-pencil-alt text-[10px]"></i></button>
                          <button onClick={() => onDeleteUnit(unit)} className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center"><i className="fas fa-trash-alt text-[10px]"></i></button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="p-4 bg-gray-50 border-t">
              <button onClick={() => setIsManagingUnits(false)} className="w-full bg-white py-4 rounded-xl text-gray-400 font-black text-[10px] uppercase border">Selesai</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FormInput({ label, name, type = 'text', placeholder, value, required, onChange }: { label: string; name: string; type?: string; placeholder?: string; value?: string; required?: boolean; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-black text-gray-400 ml-3 uppercase">{label}</label>
      <input 
        type={type} 
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full bg-slate-50 p-4 rounded-2xl text-xs font-bold border-none outline-none focus:ring-2 focus:ring-command-accent/20 transition-all placeholder:text-gray-300"
      />
    </div>
  );
}

function FormSelect({ label, name, value, options, onChange }: { label: string; name: string; value?: string; options: string[]; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-black text-gray-400 ml-3 uppercase">{label}</label>
      <div className="relative">
        <select 
          name={name}
          value={value}
          onChange={onChange}
          className="w-full bg-slate-50 p-4 rounded-2xl text-xs font-bold border-none outline-none focus:ring-2 focus:ring-command-accent/20 appearance-none pr-10"
        >
          {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
          <i className="fas fa-chevron-down text-[10px]"></i>
        </div>
      </div>
    </div>
  );
}
